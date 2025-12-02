//demonstrate the array and object distructuring
const numbers = [10, 20, 30];

const [a, b, c] = numbers;

console.log(a);
console.log(b);
console.log(c);


const person = {
    name: "Utsav",
    age: 19,
    city: "Rajkot"
};

const { name, age, city } = person;

console.log(name);
console.log(age);
console.log(city);
