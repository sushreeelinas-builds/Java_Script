// 1.Operators

// a = false
// b = false
// c = a||b
// console.log(c)

// let b = 5;
// console.log(b++); //5
// console.log(b++);   
// console.log(b); 
// console.log(b); 


// ternary operators
// let age = 20;
// let a = age >= 18 ? "Eligible" : "Not Eligible";
// console.log(a);


//Nullish Coalescing Operator (??)
// let username = null;
// let result = username ?? "Guest";
// console.log(result);

// let username = "abc";
// let result = username ?? "Guest";
// console.log(result);

let username = undefined;
let result = username ?? "Guest";
console.log(result);


// Meaning:
// - If the left-side value is null or undefined, return the right-side value.
// - Otherwise, return the left-side value.

// optional changing
// let student = {
//     name: "Elina",
//     age:20,
//     address: {city:"bbsr" , pin:2112}
// };

// console.log(student.address?.phone);


//ex.  Spread operators
// let a= [1,2,3,4]
// let b= [5,6,7,8]
// let c=[...a , ...b]
// console.log(c)

// 1.  let student = {
//     name: "Elina",
//     age: 20,
//     city: "Bhubaneswar",
//     course: "MCA"
// };
// let { name, ...details } = student;
// console.log(name);
// console.log(details);


// 2.  let student = {
//     name: "Elina",
//     age: 20
// };
// let newStudent = {
//     ...student,
//     city: "Bhubaneswar",
//     course: "MCA"
// };
// console.log(newStudent);

// function a(c,v,...b){
//     console.log(b)
//     console.log(c)
// }
// a(1,2,3,4,5)


//1.  let a = 10;
// let b = 5;
// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// console.log(a / b);

//2.  let a = 17;
// let b = 5;
// console.log(a % b);


// 3. let x = 2;
// console.log(x ** 3);


//4.  let a = 10;
// console.log(a++);
// console.log(a);


//5.  let a = 10;
// console.log(++a);


// 6. let a = 10;
// a += 5;
// console.log(a);


// 7. let x = 20;
// x -= 8;
// console.log(x);


// 8.  let a = 5;
// a *= 4;
// console.log(a);


// 9.  let x = 30;
// x /= 5;
// console.log(x);





  


let details={
    name : "elina",
    address : {city : "bbsr"}
}
console.log(details.address.city);
// console.log(details.contact.phone);
console.log(details.contact?.phone);


// JavaScript Operators
// In JavaScript, operators are special symbols used to perform operations on variables and values.

// For example, operators help us:
// - Add, subtract, multiply and divide numbers.
// - Compare two values.
// - Check whether conditions are true or false.
// - Assign values to variables.
// - Perform logical operations.
// - Work with strings and objects.
// JavaScript operators are divided into several categories.
// 1. Arithmetic Operators
// Arithmetic operators are used to perform mathematical calculations.
// Operator	 Name	         Example	  Output
// +	        Addition	      10 + 5	    15
// -	       Subtraction	      10 - 5	     5
// *	     Multiplication	      10 * 5	    50
// /	        Division	      10 / 5	     2
// %	        Modulus	          10 % 3	     1
// **	     Exponentiation	      2 ** 3	     8
// ++	        Increment	       a++	     Increases by 1
// --	        Decrement	       a--	     Decreases by 1
// Example:
// let a = 10;
// let b = 3;

console.log(a + b);  // 13
console.log(a - b);  // 7
console.log(a * b);  // 30
console.log(a / b);  // 3.333...
console.log(a % b);  // 1
console.log(a ** b); // 1000


// A. Increment Operator (++)
// The increment operator increases a variable's value by 1.

// There are two types:

// 1. Post-increment (a++)

// First uses the current value, then increases it.
// let a = 5;

// console.log(a++); //5
// console.log(a);  //6

// Explanation:
// - First, a is 5.
// - console.log(a++) prints 5.
// - Then the value increases to 6.
// 2. Pre-increment (++a)

// First increases the value, then uses it.
// let a = 5;

// console.log(++a); //6
// console.log(a); //6


// B. Decrement Operator (--)
// The decrement operator decreases a variable's value by 1.

// Post-decrement (a--)
// let a = 10;

// console.log(a--); //10
// console.log(a); //9


// Pre-decrement (--a)
// let a = 10;

// console.log(--a); //9
// console.log(a); //9

// 2. Assignment Operators
// Assignment operators assign values to variables or update existing values.
// Operator	Example	Same as
// =	        a = 10	Assign 10
// +=	        a += 5	a = a + 5
// -=	        a -= 5	a = a - 5
// *=	        a *= 5	a = a * 5
// /=	        a /= 5	a = a / 5
// %=	        a %= 5	a = a % 5
// **=	       a **= 2	a = a ** 2

// Example:
// let a = 10;

// a += 5;
// console.log(a); // 15

// a -= 3;
// console.log(a); // 12

// a *= 2;
// console.log(a); // 24

// a /= 4;
// console.log(a); // 6

// a %= 4;
// console.log(a); // 2


// 3. Comparison Operators
// Comparison operators compare two values and return a Boolean result: true or false.

// Operator	Meaning	               Example	    Output
// ==	       Equal value	          5 == "5"	    true
// ===	     Equal value and type	  5 === "5"	    false
// !=	        Not equal	           5 != 3	    true
// !==	    Not equal value or type	  5 !== "5"	    true
// >	       Greater than	           10 > 5	    true
// <	        Less than	           10 < 5	    false
// >=	    Greater than or equal	   10 >= 10	    true
// <=	     Less than or equal	       5 <= 10	    true
  
// A.Equal operator (==)
// Checks whether two values are equal after type conversion if necessary.
// let a = 10;
// let b = "10";

// console.log(a == b); //true



// B. Strict equal operator (===)
// Checks both value and data type.
// let a = 10;
// let b = "10";

// console.log(a === b); //false


// Because:
// - a is a number.
// - b is a string.
// - Their data types are different.
// Best practice
//  Prefer === and !== to avoid unexpected type conversions.
// 4. Logical Operators
// Logical operators are used to combine multiple conditions.

// There are three main logical operators:

// | Operator | Name | Meaning |
// |---|---|---|
// | && | AND | All conditions must be true |
// | || | OR | At least one condition must be true |
// | ! | NOT | Reverses the Boolean result |
// A. AND operator (&&)
// Returns true when both conditions are true.


// let age = 22;
// let hasLicense = true;
// console.log(age >= 18 && hasLicense); //true

// Truth table:
// A	      B  	A && B
// true	true	true
// true	false	false
// false	true	false
// false	false	false

// B. OR operator (||)
// Returns true if at least one condition is true.
// let age = 17;
// let hasPermission = true;

// console.log(age >= 18 || hasPermission); //true

// Truth table:
// A	      B	   A || B
// true	true	true
// true	false	true
// false	true	true
// false	false	false

// C. NOT operator (!)
// Reverses the Boolean value.
// let isLoggedIn = true;

// console.log(!isLoggedIn); // false


// Practical example: Driving Licence

// let age = 20;
// let hasPassedTest = true;

// if (age >= 18 && hasPassedTest) {
//     console.log("Licence Approved");
// } else {
//     console.log("Licence Not Approved");
// }


// Output:
// Licence Approved


// 5. Unary Operators
// Unary operators work with only one operand.
// Operator	Purpose
// +	        Converts value into a number
// -	        Changes the sign
// !	        Reverses Boolean value
// typeof	    Checks data type
// ++	        Increments value
// --	        Decrements value

// Example:
// let a = "20";

// console.log(+a);       // 20
// console.log(-a);       // -20
// console.log(typeof a); // string
// console.log(typeof +a);// number


// 6. Ternary Operator (? :)
// The ternary operator is a short form of the if...else statement.

// Syntax:
// condition ? valueIfTrue : valueIfFalse;


// Example:
// let age = 20;

// let result = age >= 18 ? "Eligible" : "Not Eligible";
// console.log(result); //Eligible

// Explanation:
// - If age is 18 or above, it returns Eligible.
// - Otherwise, it returns Not Eligible.

// 7. Nullish Coalescing Operator (??)
// The nullish coalescing operator provides a default value when the left-side value is null or undefined.

// Example:
// let username = null;
// let result = username ?? "Guest";
// console.log(result); // Guest


// Another example:
// let age = 0;
// console.log(age ?? 18); //0

// Difference between OR and Nullish Coalescing
// let a = 0;

// console.log(a || 10); // 10
// console.log(a ?? 10); // 0


// - || checks falsy values.
// - ?? checks only null and undefined.
// 8. Optional Chaining Operator (?.)
// Optional chaining safely accesses object properties without throwing an error when an intermediate value is null or undefined.

// Example:
// let student = {
//     name: "Elina",
//     address: {
//         city: "Bhubaneswar"
//     }
// };

// console.log(student.address?.city); //Bhubaneswar


// If the address does not exist:
// let student = {
//     name: "Elina"
// };
// console.log(student.address?.city); //undefined


// 9. Bitwise Operators
// Bitwise operators perform operations on the binary representation of numbers.
// Operator	Name
// &	AND
// \|	OR
// ^	XOR
// ~	NOT
// <<	Left shift
// >>	Sign-propagating right shift
// >>>	Zero-fill right shift

// Example:
// let a = 5;  // Binary: 0101
// let b = 3;  // Binary: 0011

// console.log(a & b);  // 1
// console.log(a | b);  // 7
// console.log(a ^ b);  // 6
// console.log(a << 1); // 10


// 10. String Operators
// The + and += operators can also join strings. This is called string concatenation.

// Example:
// let firstName = "Elina";
// let lastName = "Sahoo";
// let fullName = firstName + " " + lastName;
// console.log(fullName); //Elina Sahoo


// Using +=:
// let message = "Hello";
// message += " Elina";
// console.log(message); //Hello Elina

// 11. Type Operators
// These operators help identify or check data types and object relationships.
// A. typeof operator
// Returns the data type of a value.
// console.log(typeof 100);        // number
// console.log(typeof "Elina");    // string
// console.log(typeof true);       // boolean
// console.log(typeof undefined);  // undefined
// console.log(typeof {});         // object


// B. instanceof operator
// Checks whether an object belongs to a particular constructor or class.
// let arr = [10, 20, 30];
// console.log(arr instanceof Array);//true

// 12. Spread and Rest Operators (...)
// Both use three dots, but their purpose is different.
// A. Spread operator
// Expands elements of an array or properties of an object.

// let arr1 = [10, 20, 30];
// let arr2 = [...arr1, 40, 50];
// console.log(arr2); // [10, 20, 30, 40, 50]


// B. Rest operator
// Collects multiple values into a single array.
// function add(...numbers) {
//     console.log(numbers);
// }

// add(10, 20, 30, 40); //[10, 20, 30, 40]


// 13. Operator Precedence
// Operator precedence determines which operation is performed first in an expression.

// Example:
// let result = 10 + 5 * 2;
// console.log(result);//20

// Why?
// 1. Multiplication happens first: 5 * 2 = 10.
// 2. Addition happens next: 10 + 10 = 20.
// Some common precedence levels:

// | Priority | Operator |
// |---|---|
// | High | () |
// | High | ++, -- (prefix) |
// | | ** |
// | | *, /, % |
// | | +, - |
// | | <, >, <=, >= |
// | | ==, ===, !=, !== |
// | | && |
// | | || |
// | | ?? |
// | Low | ? :, assignment |

// Use parentheses () to make expressions clearer.