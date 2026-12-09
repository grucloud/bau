export default function todoList({ bau, stores }) {
  const { main, h1, button, p, ul, li } = bau.tags;
  const { run, isPending, error, data, completed } = stores.todo.todos;

  const loadTodos = () => {
    void run().catch(() => {
      // The view displays the query's error state.
    });
  };

  return function TodoList() {
    return main(
      {
        style:
          "font-family: system-ui; max-width: 36rem; margin: 3rem auto; padding: 0 1rem",
      },
      h1("Todo list"),
      button(
        { type: "button", disabled: isPending, onclick: loadTodos },
        "Load todos"
      ),
      () => {
        if (isPending.val) return p({ role: "status" }, "Loading todos…");
        if (error.val) return p({ role: "alert" }, error.val);
        if (!completed.val) return "";
        if (!data.val.length) return p("No todos yet.");
        return ul(data.val.map(({ title }) => li(title)));
      }
    );
  };
}
