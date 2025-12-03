
const todoList = new TodoList("My Tasks");
const container = document.getElementById('container');

todoList.addItem("Learn JavaScript");
todoList.addItem("Practice OOP");
todoList.addItem("Build a project");

todoList.items[1].toggle();

if (container) {
    todoList.render(container);
}

function addNewItem() {
    const title = prompt("Enter task title:");
    if (title) {
        todoList.addItem(title);
        todoList.render(container);
    }
}

function toggleFirst() {
    if (todoList.items.length > 0) {
        todoList.items[0].toggle();
        todoList.render(container);
    }
}

function renderList() {
    todoList.render(container);
    console.log("List re-rendered");
    console.log("Completed:", todoList.getCompleted().length);
    console.log("Pending:", todoList.getPending().length);
}

console.log("=== A7: TodoList initialized ===");
console.log("Total items:", todoList.items.length);
console.log("Completed:", todoList.getCompleted().length);
console.log("Pending:", todoList.getPending().length);