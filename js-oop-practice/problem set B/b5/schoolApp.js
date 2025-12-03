// schoolApp.js
import { Person, Student, Teacher } from './models/index.js';

const alice = new Student('Alice', 17, 'A');
const bob = new Teacher('Bob', 45, 'Mathematics');
const carol = new Person('Carol', 30);

console.log(alice.introduce()); // Hi, I'm Alice, 17 years old.
console.log(alice.study());     // Alice is studying (grade A).
console.log(bob.teach());       // Bob teaches Mathematics.
console.log(carol.introduce());