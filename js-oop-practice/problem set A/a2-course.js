class Course {
  constructor(title, hours) {
    this.title = title;
    this.hours = hours;
  }

  describe() {
    console.log(`${this.title} – ${this.hours} hours`);
  }

  isLong() {
    return this.hours >= 60;
  }
}

console.log("=== A2: Course Class ===");
const course1 = new Course("JavaScript Fundamentals", 45);
const course2 = new Course("Advanced Web Development", 80);

course1.describe();
course2.describe();

console.log(`Is course1 long? ${course1.isLong()}`);
console.log(`Is course2 long? ${course2.isLong()}`);