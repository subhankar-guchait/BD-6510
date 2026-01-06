//rest operator
//it is used to gather remaining elemnet of an array, object, or function arguments into a single variable

// function parameter

function sum(...numbers) {
  return numbers.reduce((acc, curr) => {
    return acc + curr;
  }, 0);
}

console.log(sum(1, 2, 3, 4, 5));

//array destructuring

let numbers = [10, 20, 30, 40, 50, 60];
const [first, second, ...rest] = numbers;

console.log(first, second, rest);

// const [...remaining,last] = numbers; //wrong method : the rest operator (...) must be the last element

const person = { name: "John", age: 30, city: "NYC", job: "Dev" };

const { name, age, ...details } = person;
console.log(details); // { city: 'NYC', job: 'Dev' }
