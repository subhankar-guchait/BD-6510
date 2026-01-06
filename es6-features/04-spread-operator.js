// 4. spread operator

//spread operator spreds array to individual elements

let numbers = [10, 20, 30, 40, 50, 60];

let maxNumber = Math.max(...numbers);

console.log(maxNumber); //60

const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const combinedArray = [...nums1, ...nums2];
console.log(combinedArray); // [1,2,3,4,5,6]
