// 2. arrorw functions

//normal function
let sum = function (a, b) {
  return a + b;
};

//arrow function

let sumArrowWay = (a, b) => {
  return a + b;
};

//arrow function don't have their own this thats why when we create object method arrow function doesn't refer to the object but normal function refer to object it self
//arrow function is not hoisted so means we can't acess it before declearion
