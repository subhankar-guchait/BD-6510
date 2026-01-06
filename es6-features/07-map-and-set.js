//7. map and set

//map: its an object store key : value pair like object
//but in normal objcetr keys are string but here key can be any type objects, functions, primitive value

const map1 = new Map();

map1.set("1", "str1"); // a string type key
map1.set(1, "num1"); // a numeric type key
map1.set(true, "bool1"); // a boolean type key

console.log(map1.get(true));

//set : it contains only unique values

let set1 = new Set();

set1.add(2);
set1.add(3);
set1.add(4);

console.log(set1);
