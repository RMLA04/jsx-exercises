class Student {
  constructor(firstName, lastName, group) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.group = group;
  }

  greet() {
    console.log(`Hi, I'm ${this.firstName} from ${this.group}`);
  }
}


console.log("=== A1: Student Class ===");
const student1 = new Student("Adolat", "Gharibshoeva", "SE-101");
const student2 = new Student("Malohat", "Gharibshoeva", "SE-102");

student1.greet();
student2.greet();