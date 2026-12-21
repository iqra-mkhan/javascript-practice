// ===== 1. if =======
let temp = 35;
if (temp > 30) {
  console.log("It is hot");
}

// ===== 2. if...else =====
let age = 16;
if (age >= 18) {
  console.log("You can vote");
} else {
  console.log("You cannot vote yet");
}

// ===== 3. else if ladder =====
let marks = 72;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 60) {
  console.log("Grade B");
} else if (marks >= 40) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

// ===== 4. Nested if =====
let hasId = true;
let userAge = 22;
if (userAge >= 18) {
  if (hasId) {
    console.log("Entry allowed");
  } else {
    console.log("Show your ID");
  }
}

// ===== 5. Logical operators in conditions =====
let isWeekend = true;
let isHoliday = false;
if (isWeekend || isHoliday) {
  console.log("No work today");
}
if (userAge >= 18 && hasId) {
  console.log("Verified adult");
}
if (!isHoliday) {
  console.log("Not a holiday");
}

// ===== 6. Ternary operator =====
let num = 7;
console.log(num % 2 === 0 ? "Even" : "Odd");   // Odd

// ===== 7. switch statement =====
let day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Other day");
}

// ===== 8. Truthy and falsy values =====
// Falsy: false, 0, "", null, undefined, NaN
let name = "";
if (name) {
  console.log("Name found");
} else {
  console.log("Name is empty");
}

// ===== 9. Mini programs =====
// Largest of three numbers
let n1 = 15, n2 = 42, n3 = 27;
if (n1 >= n2 && n1 >= n3) {
  console.log("Largest:", n1);
} else if (n2 >= n1 && n2 >= n3) {
  console.log("Largest:", n2);
} else {
  console.log("Largest:", n3);
}

// Leap year check
let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log(year, "is a leap year");
} else {
  console.log(year, "is not a leap year");
}