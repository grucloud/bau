import Bau from "@grucloud/bau";
import todoStore from "./stores/todoStore.js";
import todoList from "./ui/todoList.js";

const context = { bau: Bau(), window };
context.stores = { todo: todoStore(context) };

const { TodoList } = todoList(context);
document.getElementById("app").replaceChildren(TodoList());
