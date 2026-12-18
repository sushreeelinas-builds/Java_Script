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

// let username = undefined;
// let result = username ?? "Guest";
// console.log(result);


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

function a(...b){
    console.log(b)
}
a(1,2,3,4,5)
  


