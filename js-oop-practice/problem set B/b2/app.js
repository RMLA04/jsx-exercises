// app.js
import createUser from './user.js';

const user1 = createUser('Alice', 'admin');
const user2 = createUser('Bob', 'editor');
const user3 = createUser('Charlie');

console.log(user1); // { id: 1, name: 'Alice', role: 'admin' }
console.log(user2); // { id: 2, name: 'Bob', role: 'editor' }
console.log(user3); // { id: 3, name: 'Charlie', role: 'user' }