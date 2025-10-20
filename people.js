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
