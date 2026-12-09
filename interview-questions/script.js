// if ([] == true) {
//     console.log("absent");
    
// } else {
//     console.log("present");
    
// }

// let obj = {
//     a: {
//         b: undefined
//     }
// }

// console.log(obj.a?.b?.c?.d ?? 'aryan');

// var abc = 123;
// if (function f(){}) {
//     abc = abc+typeof f
// }

// console.log(abc);


// function sum(a) {
//     return function (b) {
//         if (b === undefined) { // Base case: no argument passed
//             return a;
//         }
//         return sum(a + b); // Recursive call with accumulated sum
//     };
// }
// console.log(sum(1)(2)(3)(4)()); // Output: 10

//   console.log([] + []);
  
// let arr = [1, 2, 4, 7];
  
// function twoSum(arr, target) {
  
//   for (let i = 0; i < arr.length; i++){
//     for (let j  = i; j < arr.length; j++){
//       if (arr[i] + arr[j] === target) {
//         return [i, j]
//       }
//     }
//   }
//   return -1;
// }

// console.log(twoSum(arr, 23))

function debounce(fn, delay) {
  
  let interval;

  return (...args) => {
    clearTimeout(interval);

    interval = setTimeout(() => {
      fn(this, args);  
    }, delay);
  }
}