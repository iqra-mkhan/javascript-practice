// ===== 1. Function declaration =====
function sayHello() {
  console.log("Hello, welcome to JavaScript!");
}
sayHello();

// ===== 2. Parameters =====
function greetUser(userName) {
  console.log("Hello,", userName);
}
greetUser("Iqra");

// ===== 3. Return value =====
function addNumbers(num1, num2) {
  return num1 + num2;
}
let result = addNumbers(10, 5);
console.log("Sum:", result);               // 15

// ===== 4. Default parameter =====
function welcome(person = "Guest") {
  console.log("Welcome,", person);
}
welcome();                                 // Welcome, Guest
welcome("Iqra");                           // Welcome, Iqra

// ===== 5. Function expression =====
const square = function (num) {
  return num * num;
};
console.log("Square of 4:", square(4));    // 16

// ===== 6. Arrow function =====
const cube = (num) => num * num * num;
console.log("Cube of 3:", cube(3));        // 27

// ===== 7. Scope =====
let globalMessage = "I am global";
function showScope() {
  let localMessage = "I am local";
  console.log(globalMessage);              // works
  console.log(localMessage);               // works
}
showScope();
// console.log(localMessage);  // error: only exists inside the function

// ===== 8. A function calling another function =====
function area(length, width) {
  return length * width;
}
function showArea(length, width) {
  console.log("Area:", area(length, width));
}
showArea(5, 4);                            // 20

// ===== 9. Functions with conditions =====
function checkEvenOdd(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log(checkEvenOdd(7));              // Odd

function findLargest(p, q) {
  return p > q ? p : q;
}
console.log(findLargest(15, 42));          // 42

// ===== 10. Functions with loops =====
function sumUpTo(limit) {
  let sum = 0;
  for (let i = 1; i <= limit; i++) {
    sum += i;
  }
  return sum;
}
console.log("Sum up to 10:", sumUpTo(10)); // 55

function factorial(num) {
  let answer = 1;
  for (let i = 1; i <= num; i++) {
    answer *= i;
  }
  return answer;
}
console.log("Factorial of 5:", factorial(5)); // 120

// ===== 11. Mini program: Celsius to Fahrenheit =====
function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}
console.log("100 C in F:", toFahrenheit(100)); // 212