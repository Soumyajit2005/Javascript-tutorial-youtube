// console.log("Hello, World!");
// console.log(5+3);
// console.log(5*2);
// console.log(5 -1);

// let myNumber = 10;
// console.log(myNumber + 3);
// console.log(myNumber + 2);
// console.log(myNumber + 4);
// console.log(myNumber + 3);
// console.log(myNumber * 2);
// console.log(myNumber - 1);

// function add(number1, number2){
//     let result = number1 + number2
//     return result
// }

// console.log(add(5,3))
// console.log(add(10,7))
// console.log(add(5,9))

// console.log(0.1 + 0.2);

// let num1 = 0.1;
// let num2 = 0.2;
// let result = (num1 * 10 + num2 * 10) / 10; // 0.1 -> 1 + 0.2 -> 2 = 3/10 -> 0.3
// console.log(result);

// function calculate(operation, a, b) {
//   let result;
//   if (operation === "add") {
//     result = a + b;
//   } else if (operation === "subtract") {
//     result = a - b;
//   } else if (operation === "multiply") {
//     result = a * b;
//   } else if (operation === "divide") {
//     result = a / b;
//   }

//   return result;
// }

// console.log(calculate("add", 10, 5));

let lastAnswer = 0;

function calculate(operation, a, b) {
  let result;
  if (operation === "add") {
    result = a + b;
  } else if (operation === "subtract") {
    result = a - b;
  } else if (operation === "multiply") {
    result = a * b;
  } else if (operation === "divide") {
    result = a / b;
  }

  lastAnswer = result;

  return result;
}

console.log(calculate("add", 10, 5)); // 15
console.log(calculate("multiply", lastAnswer, 2));
