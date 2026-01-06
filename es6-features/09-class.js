//9. javascript classes

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  //method
  print() {
    console.log(`${this.name} is ${this.age} years old`);
  }
}

const p1 = new Person("subha", 25);

p1.print();
