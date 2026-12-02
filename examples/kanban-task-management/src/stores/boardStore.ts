// The boards, their columns and their tasks, kept in localStorage. The
// sample boards of data.json are shown on the first visit.
//
// The data is small: one state holds all the boards, and each change assigns
// a new array, so the views reading it re-render.

import type { Context } from "@grucloud/bau-ui/context";
import sample from "../data/data.json";

export type Subtask = { id: string; title: string; isCompleted: boolean };
export type Task = { id: string; title: string; description: string; subtasks: Subtask[] };
export type Column = { id: string; name: string; tasks: Task[] };
export type Board = { id: string; name: string; columns: Column[] };

// What the forms give: a column or a subtask without an id is a new one
export type ColumnInput = { id?: string; name: string };
export type SubtaskInput = { id?: string; title: string };
export type TaskInput = {
  title: string;
  description: string;
  subtasks: SubtaskInput[];
  columnId: string;
};

const STORAGE_KEY = "kanban:v1";

export const uid = () => Math.random().toString(36).slice(2, 10);

// "Product Launch" -> "product-launch", for the url of a board
export const slugify = (name: string) =>
  name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "board";

export const sameName = (a: string, b: string) => a.trim().toLowerCase() == b.trim().toLowerCase();

export default function boardStore(context: Context) {
  const { bau, window } = context;

  const load = (): Board[] => {
    try {
      const text = window.localStorage.getItem(STORAGE_KEY);
      if (text) return JSON.parse(text).boards;
    } catch {
      // Unreadable: start again from the sample boards
    }
    return structuredClone(sample.boards);
  };

  const boards = bau.state<Board[]>(load());

  const save = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ boards: boards.val }));
    } catch {
      // Storage full or unavailable: the changes last until the page is closed
    }
  };

  const set = (next: Board[]) => {
    boards.val = next;
    save();
  };

  const mapBoard = (boardId: string, change: (board: Board) => Board) =>
    set(boards.val.map((board) => (board.id == boardId ? change(board) : board)));

  const mapTask = (board: Board, taskId: string, change: (task: Task) => Task): Board => ({
    ...board,
    columns: board.columns.map((column) => ({
      ...column,
      tasks: column.tasks.map((task) => (task.id == taskId ? change(task) : task)),
    })),
  });

  // Boards

  const getBoard = (boardId: string) => boards.val.find((board) => board.id == boardId);

  const nameUsed = (name: string, exceptId?: string) =>
    boards.val.some((board) => board.id != exceptId && sameName(board.name, name));

  const newColumns = (columns: ColumnInput[], previous: Column[] = []): Column[] =>
    columns.map(({ id, name }) => {
      const known = previous.find((column) => column.id == id);
      return known ? { ...known, name: name.trim() } : { id: uid(), name: name.trim(), tasks: [] };
    });

  const addBoard = ({ name, columns }: { name: string; columns: ColumnInput[] }) => {
    const base = slugify(name);
    let id = base;
    for (let n = 2; getBoard(id); n++) id = `${base}-${n}`;
    set([...boards.val, { id, name: name.trim(), columns: newColumns(columns) }]);
    return id;
  };

  // A column left out is deleted with its tasks
  const updateBoard = (boardId: string, { name, columns }: { name: string; columns: ColumnInput[] }) =>
    mapBoard(boardId, (board) => ({ ...board, name: name.trim(), columns: newColumns(columns, board.columns) }));

  const deleteBoard = (boardId: string) => set(boards.val.filter((board) => board.id != boardId));

  // Tasks

  const findTask = (board: Board, taskId: string) => {
    for (const column of board.columns) {
      const task = column.tasks.find(({ id }) => id == taskId);
      if (task) return { task, column };
    }
  };

  const newSubtasks = (subtasks: SubtaskInput[], previous: Subtask[] = []): Subtask[] =>
    subtasks.map(({ id, title }) => {
      const known = previous.find((subtask) => subtask.id == id);
      return { id: known?.id ?? uid(), title: title.trim(), isCompleted: known?.isCompleted ?? false };
    });

  const addTask = (boardId: string, { title, description, subtasks, columnId }: TaskInput) => {
    const task: Task = {
      id: uid(),
      title: title.trim(),
      description: description.trim(),
      subtasks: newSubtasks(subtasks),
    };
    mapBoard(boardId, (board) => ({
      ...board,
      columns: board.columns.map((column) =>
        column.id == columnId ? { ...column, tasks: [...column.tasks, task] } : column,
      ),
    }));
    return task.id;
  };

  // A task moved to another column goes to its end
  const updateTask = (boardId: string, taskId: string, { title, description, subtasks, columnId }: TaskInput) => {
    mapBoard(boardId, (board) => {
      const changed = mapTask(board, taskId, (task) => ({
        ...task,
        title: title.trim(),
        description: description.trim(),
        subtasks: newSubtasks(subtasks, task.subtasks),
      }));
      return moveIn(changed, taskId, columnId);
    });
  };

  const deleteTask = (boardId: string, taskId: string) =>
    mapBoard(boardId, (board) => ({
      ...board,
      columns: board.columns.map((column) => ({ ...column, tasks: column.tasks.filter(({ id }) => id != taskId) })),
    }));

  const setSubtask = (boardId: string, taskId: string, subtaskId: string, isCompleted: boolean) =>
    mapBoard(boardId, (board) =>
      mapTask(board, taskId, (task) => ({
        ...task,
        subtasks: task.subtasks.map((subtask) => (subtask.id == subtaskId ? { ...subtask, isCompleted } : subtask)),
      })),
    );

  // Moves a task to a column, at an index of that column (the end by
  // default). A task staying in its column keeps its place without an index.
  const moveIn = (board: Board, taskId: string, columnId: string, index?: number): Board => {
    const found = findTask(board, taskId);
    if (!found) return board;
    if (found.column.id == columnId && index == undefined) return board;
    const columns = board.columns.map((column) => ({
      ...column,
      tasks: column.tasks.filter(({ id }) => id != taskId),
    }));
    return {
      ...board,
      columns: columns.map((column) => {
        if (column.id != columnId) return column;
        const tasks = [...column.tasks];
        tasks.splice(index ?? tasks.length, 0, found.task);
        return { ...column, tasks };
      }),
    };
  };

  const moveTask = (boardId: string, taskId: string, columnId: string, index?: number) =>
    mapBoard(boardId, (board) => moveIn(board, taskId, columnId, index));

  return {
    boards,
    getBoard,
    nameUsed,
    addBoard,
    updateBoard,
    deleteBoard,
    findTask,
    addTask,
    updateTask,
    deleteTask,
    setSubtask,
    moveTask,
  };
}

export type BoardStore = ReturnType<typeof boardStore>;
