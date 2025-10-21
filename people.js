class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
  get initials() {
    const firstNameInitial = this.firstName?.[0] ?? "";
    const lastNameInitial = this.lastName?.[0] ?? "";
    return `${firstNameInitial}.${lastNameInitial}.`;
  }
}

const p1 = new Person("Dominik", "Manipulation");
const p2 = new Person("Justus", "Gausch");
const p3 = new Person("Adam", "Array");
console.log(p1.getFullName());
console.log(p1.initials);
console.log(p2.getFullName());
console.log(p2.initials);
console.log(p3.getFullName());
console.log(p3.initials);

// class Person {
//   constructor(firstName, lastName) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//   }

//   getFullName() {
//     return this.firstName + " " + this.lastName;
//   }

//   get initials() {
//     let firstNameInitial = "";
//     let lastNameInitial = "";

//     if (this.firstName && this.firstName.length > 0) {
//       firstNameInitial = this.firstName[0];
//     }

//     if (this.lastName && this.lastName.length > 0) {
//       lastNameInitial = this.lastName[0];
//     }

//     return firstNameInitial + "." + lastNameInitial + ".";
//   }
// }

// const p = new Person("Dominik", "Manipulation");
// console.log(p.getFullName());
// console.log(p.initials);

class Employee extends Person {
  #salary = 0;
  #employeeId;

  constructor(firstName, lastName, employeeId) {
    super(firstName, lastName);
    this.#employeeId = employeeId;
    this.#salary = 50000;
  }
  get id() {
    return this.#employeeId;
  }
  set salary(newSalary) {
    if (newSalary < this.#salary) {
      console.error("Salery cannot be decreased!");
    } else {
      this.#salary = newSalary;
    }
  }
  get annualPay() {
    return this.#salary;
  }
}

const worker = new Employee("Justus", "Gausch", "123456789");
console.log(worker.getFullName());
console.log(worker.id);
console.log(worker.annualPay);
worker.salary = 60000;
worker.salary = 50000;
console.log(worker.annualPay);

class Manager extends Employee {
  #projectsManaged = [];

  constructor(firstName, lastName, employeeId) {
    super(firstName, lastName, employeeId);
  }

  assignProject(projectName) {
    this.#projectsManaged.push(projectName);
  }

  get projectCount() {
    return this.#projectsManaged.length;
  }
}

const projectManager = new Manager("Julia", "Layrinth", "987654321");
console.log(projectManager.getFullName());
projectManager.assignProject("Chefin");
projectManager.assignProject("App Launch");
console.log(projectManager.projectCount);

class ProjectTask {
  #status = "Pending";

  constructor(description, assignedTo) {
    this.description = description;
    this.assignedTo = assignedTo;
  }

  get isDone() {
    return this.#status === "Completed";
  }

  markInProgress() {
    this.#status = "InProgress";
  }

  completeTask() {
    this.#status = "Completed";
  }
}

const projectManager1 = new Manager("Adam", "Array", "112233445566");
const worker2 = new Employee("Imad", "Index", "2233223332");

const task1 = new ProjectTask("Implement login feature", worker2);

console.log(task1.isDone);
task1.markInProgress();
task1.completeTask();
console.log(task1.isDone);

const projectManager2 = new Manager("Lena", "Smith", "M901");
const developer = new Employee("Ben", "Carter", "E550");

// 2. Test Salary Setter (Validation)
projectManager2.salary = 75000; // ✅ Valid (Current: 50000 -> New: 75000)
projectManager2.salary = 70000; // ❌ Logs error, salary remains 75000.

// 3. Test Task Creation (Utility Class)
const task2 = new ProjectTask("Implement login feature", developer);
task2.markInProgress();

// 4. Test Getters/Inheritance
console.log(`Manager Initials: ${projectManager2.initials}`); // L.S.
console.log(`Task Status: ${task2.isDone}`); // false
console.log(`Annual Pay: ${projectManager2.annualPay}`); // 75000