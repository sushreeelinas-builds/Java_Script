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





  


