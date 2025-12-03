
import { Person } from './person.js';

export class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  study() {
    return `${this.name} is studying (grade ${this.grade}).`;
  }
}