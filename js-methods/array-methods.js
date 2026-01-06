//array methods

let arr = [1, 2, 3, 4];

arr.push(5); //add 5 in last
arr.push(6); //add 6 in last
arr.pop(); //removes last elemnet
arr.shift(); //removes the first elemnt
arr.unshift(8); //add in first

console.log(arr);

//map - it transforms each elemnt of array and returns new element

const doubleArr = arr.map((x) => {
  return x * 2;
});

console.log(doubleArr);

//filter - it will return a new array of elment those satisfy condition

const evenArr = arr.filter((x) => {
  return x % 2 == 0;
});

console.log(evenArr);

// reduce - it is used to return single value result like sum,max

const sum = arr.reduce((acc, curr) => {
  acc += curr;
  return acc;
}, 0);

console.log(sum);
