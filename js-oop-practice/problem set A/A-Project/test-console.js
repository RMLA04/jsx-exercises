console.log("=== A6: Creating Todo List ===");
const myTodos = new TodoList("My Daily Tasks");
console.log("Todo list created:", myTodos.name);

console.log("\n=== Adding Items ===");
myTodos.addItem("Learn JavaScript");
myTodos.addItem("Practice OOP");
myTodos.addItem("Build a project");
myTodos.addItem("Review code");
console.log("Total items:", myTodos.items.length);

console.log("\n=== Toggle Some Items ===");
myTodos.items[0].toggle(); 
myTodos.items[2].toggle(); 
console.log("Item 0:", myTodos.items[0].title, "- completed:", myTodos.items[0].completed);
console.log("Item 2:", myTodos.items[2].title, "- completed:", myTodos.items[2].completed);

console.log("\n=== Get Completed Items ===");
const completed = myTodos.getCompleted();
console.log("Completed tasks:", completed.length);
completed.forEach(item => {
    console.log(`  [x] ${item.title}`);
});

console.log("\n=== Get Pending Items ===");
const pending = myTodos.getPending();
console.log("Pending tasks:", pending.length);
pending.forEach(item => {
    console.log(`  [ ] ${item.title}`);
});

console.log("\n=== Bonus: Remove Completed ===");
console.log("Before removal:", myTodos.items.length, "items");
myTodos.removeCompleted();
console.log("After removal:", myTodos.items.length, "items");
myTodos.items.forEach(item => {
    console.log(`  [ ] ${item.title}`);
});