//  for loop //
for (let i=1; i<=5; i++) {
    console.log("Count:", i);
}
// Counting backwards //
for (let i=5; i>=1; i--) {
    console.log("countdown;",i);
}
// Step by 2 //
for (let i=2; i<=10; i+=2) {
    console.log("Even:",i);
}
// Sum using a loop //
let total = 0;
for(let i=1; i<=10; i++) {
    total += i;
} 
console.log("Sum of 1 to 10:",total);

// Multiplication table //
for (let i=1; i<=10; i++) {
    console.log("5 x", i ,"=", 5*i);
}
// while loop //
let n=1;
while(n<=3) {
    console.log("while loop,n=",n);
    n++;
}
// do...while loop //
let x=10;
do {
    console.log("do...while runs once, x=", x);
    x++;
} while(x<5);
// break and continue //
for (let i=1; i<=10; i++) {
    if(i===3) {
        continue;
    } 
    if (i===6) {
        break;
    }
    console.log("i=",i);
}
// Looping through an array //
let fruits = ["Apple","Banana","cherry"];
for (let i=0; i<fruits.length; i++) {
    console.log(i, fruits[i]);
}
// for...of loop //
for (let fruit of fruits) {
    console.log("Fruit:", fruit);
}
// ===== Nested loop (star pattetrn) =====
for (let row = 1;row <=3; row++) {
    let stars = "";
    for (let col = 1; col<= row; col++) {
        stars += "*";
    }
    console.log(stars);
}
// Mini programs //
// Factorial of 5 //
let fact = 1;
for(let i=1; i <= 5; i++) {
    fact *= i;
}
console.log ("Factorial of 5", fact);
// Count even and odd numbers from 1 to 20 //
let evenCount = 0;
for(let i=1; i<=20; i++) {
    if (i % 2 === 0) {
        evenCount++;
    }
}
console.log("Even numbers:", evenCount);