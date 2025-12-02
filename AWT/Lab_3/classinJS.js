//demonstrate how to create classw in js

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    Hello() {
        console.log(`Hello! My name is ${this.name} and I am ${this.age} years old.`);
    }
}

const person1 = new Person("Utsav", 19);
const person2 = new Person("Sahil", 19);

person1.Hello();
person2.Hello();
