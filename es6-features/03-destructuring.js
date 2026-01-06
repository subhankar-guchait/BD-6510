//3. Destructuring

//object destructuring

const fruit = {
  name: "apple",
  colour: "red",
  taste: "sweet",
};

const { name, colour } = fruit;

console.log(name, colour); //apple red

//array destructuring
let persons = ["amit", "manas", "subha", "shami", "manjit"];

const [person1, person2] = persons;

console.log(person1, person2); // amit manas
