// 2. For Loop
// The for loop is used when we know how many times we want to execute a block of code.

// Syntax:
// for (initialization; condition; increment/decrement) {
//     // code to execute
// }

// let a=5
// for ( i = 1; i <= a; i++) {
//     console.log(i);
// }

// 3. While Loop
// A while loop executes a block of code as long as the given condition is true.

// It is useful when we don't know exactly how many times the loop needs to execute.

// Syntax:
// initialization;

// while (condition) {
//     // code

//     increment/decrement;
// }

//e.g :-  
// let a = 1;
// while (a <= 5) {
//     console.log(a);
//     a++;
// }

// 4. Do...While Loop
// The do...while loop executes the code at least once, even if the condition is false.

// Syntax:
// do {
//     // code to execute
// } while (condition);

// let b = 1;
// do {
//     console.log(b);
//     b++;
// } while (b <= 5);

// 3. Nested Loops
// A nested loop means writing one loop inside another loop.

// Example 1:
// for (let i = 1; i <= 3; i++) {

//     for (let j = 1; j <= 3; j++) {

//         console.log(i, j);

//     }
// }

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         console.log(i,j);
//     }
// }

// for(let a=1; a<=10; a++){
//     if(a==5){
//         continue
//     }
//     console.log(a)
// }

// for(let a=1; a<=10; a++){
//     if(a==5){
//         break
//     }
//     console.log(a)
// }

// 5. For...In Loop
// The for...in loop is used to iterate over the properties (keys) of an object.

// Syntax:
// for (let key in object) {
//     // code
// }

// let student = {
//     name: "Elina",
//     age: 22,
//     city: "Bhubaneswar",
//     course: "MCA"
// };

// for (let key in student) {
//     console.log(key);
// }


// let student = {
//     name: "Elina",
//     age: 22,
//     city: "Bhubaneswar",
//     course: "MCA"
// };

// for (let key in student) {
//     console.log(student);
// }

// let student = {
//     name: "Elina",
//     age: 22,
//     city: "Bhubaneswar"
// };

// for (let key in student) {
//     console.log(key, ":", student[key]);
// }


// 6. For...Of Loop
// The for...of loop is used to iterate over iterable values such as arrays, strings, maps and sets.

// Syntax:
// for (let value of iterable) {
//     // code
// }

// let fruits = ["Apple", "Banana", "Mango", "Orange"];

// for (let fruit of fruits) {
//     console.log(fruit);
// }

// let name = "Elina";

// for (let char of name) {
//     console.log(char);
// }

// for (let i = 1; i <= 5; i++) {
//     let pattern = "";
//     for (let j = 1; j <= i; j++) {
//         pattern += "* ";
//     }
//     console.log(pattern);
// }


// let a=5
// for (i=1;i<=10;i++){
//     console.log(a + " X " + i +" = " +a*i)
// }


// let a= 5
// let b=1

// for(i=1;i<=5;i++){
//     b *=i
// }
// console.log(b)
    
