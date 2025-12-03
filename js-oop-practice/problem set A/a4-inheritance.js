class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`Hi, I'm ${this.name}, ${this.age} years old.`);
  }
}

class Student extends Person {
  constructor(name, age, group) {
    super(name, age);
    this.group = group;
  }

  introduce() {
    console.log(`Hi, I'm ${this.name}, I study in group ${this.group}.`);
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  introduce() {
    console.log(`Hi, I'm ${this.name}, I teach ${this.subject}.`);
  }
}


console.log("===A4: Inheritance===");
const student1 = new Student("Alice", 20, "CS-301");
const teacher1 = new Teacher("Mr. Smith", 45, "Mathematics");

student1.introduce();
teacher1.introduce();