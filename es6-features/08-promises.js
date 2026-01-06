//promises: it can be pending , fulfill or rejected

const p1 = new Promise((resolve, reject) => {
  let isTrue = Math.random() > 0.5;
  setTimeout(() => {
    if (isTrue) {
      resolve("promise fulfilled");
    } else {
      reject("promise rejected");
    }
  }, 2000);
});

p1.then((res) => {
  console.log(res);
}).catch((err) => {
  console.log(err);
});
