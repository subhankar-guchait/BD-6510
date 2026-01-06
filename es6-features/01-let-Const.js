// 1. let ,const keyword

var a = 5;

{
  let b = 2;
  console.log(b); // 2
  b = 10;
  console.log(b); // 10

  console.log(a); //5

  const c = 20;
  console.log(c);
  c = 30; // type error
}

console.log(b); // reference error
console.log(c); //reference error

//let and const both blocked scoped so we can't acess it outside block if we try to acess it it will through reference error
//we can change value in let but can't change value in const once initilized . if we try to access it it will through typr error
