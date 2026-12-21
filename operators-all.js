// operators-all.js //
// Arithmetic operators//
{ 
    let a=10;
let b=3;
console.log("add:",a+b);
console.log("subtract:",a-b);
console.log("multiply:",a*b);
console.log("divide:",a/b);
console.log("modulus:", a%b);
console.log("exponentiation:", a**b);

// Increment and decrement operators //
let count = 5;
count++;
console.log("after ++:",count);
count--;
console.log("after --:", count);

//Operators precedence //
console.log(2+3*4);
console.log((2+3)*4);

// Assignment operators //
let x=10;
x+=5; console.log("x+=5:",x);
x-=3; console.log("x-=3:",x);
x*=2; console.log("x*=2:",x);
x/=4; console.log("x/=4:",x);
x%=3; console.log("x%=3:",x);
x**=2; console.log("x**=2:",x);

// Comparison operators //
console.log(5=="5");
console.log(5==="5");
console.log (5!="5");
console.log(5!=="5");
console.log(10 > 5);
console.log(10 <5);
console.log(10>=10);
console.log(5 >=4);

// Logical operators //
let  hasticket=true;
let hasId= false;
console.log(hasticket && hasId);  // false (both condition must be true)
console.log(hasticket || hasId);  // true (either condition can be true)
console.log(!hasticket); // false (nagates the valie of hallticket)

//String operators //
let first= "Iqra";
let last= "Khan";
console.log (first + " " + last);
let msg = "Hello";
msg+= "World";
console.log (msg);
console.log ("5" + 2);
console.log ("5" - 2);

// Ternary operators //
let age = 20;
let status = age >= 18 ? "Adult" : "Minor";
console.log (status);

//Type of operator //
console.log( typeof 42); // number //
console.log (typeof "hello");  //string //
console.log( typeof true);    // boolean //
console.log (typeof undefined); // undefined //
console.log(typeof null); // object //

// Nullish operator //
let username = null;
console.log (username ?? "Guest"); // output: Guest //
}