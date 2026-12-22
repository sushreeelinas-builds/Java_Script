// Conditional Statements in JavaScript
// Conditional statements are used to execute different blocks of code depending on whether a condition is true or false.

// In simple words, conditional statements help JavaScript make decisions.

// let age = 20;

// if (age >= 18) {
//     console.log("You are eligible to vote");
// }



//if ,else 

// let age = 16;
// if (age >= 18) {
//     console.log("Eligible");
// } else {
//     console.log("Not Eligible");
// }




//if,else ,elif

// let marks = 85;
// if (marks >= 90) {
//     console.log("Grade A+");
// } else if (marks >= 80) {
//     console.log("Grade A");
// } else if (marks >= 70) {
//     console.log("Grade B");
// } else if (marks >= 40) {
//     console.log("Grade C");
// } else {
//     console.log("Fail");
// }




//Nested condition 

// let age = 22;
// let DL = true;

// if (age >= 18) {
//     // console.log("You are eligible by age");

//     if (DL) {
//         console.log("You can drive");
//     } else {
//         console.log("You need a driving licence");
//     }

// } else {
//     console.log("You are under 18. You cannot drive");
// }


//switch case
//The switch statement is used when we need to compare one value with multiple possible cases.

// Syntax:
// switch (expression) {
//     case value1:
//         // code
//         break;

//     case value2:
//         // code
//         break;

//     default:
//         // default code
// }

// let a= 2;

// switch (a){
//     case 1:
//         console.log("Hii")
//         break;

//     case 2:
//         console.log("hello")
//         break;

//     default:
//         console.log("!!!!!")
//         break;

// }

// let a=-5

// if (a>0){
//     console.log("positive number");
// }
// else if(a<0){
//     console.log("negative number");
// }
// else {
//     console.log("Zero");
// }



// let a = 2
// let b = 5
// let c = a ?? 1;
// let d = b ?? 1;

// if(c==d){
//     console.log("equal");
// }
// else if (c>d){
//     console.log('c is greater');
// }
// else if(c<d){
//     console.log("d is grater");
// }
// else{
//     console.log("not vaild")
// }


let name = "Elina";
let marks = 78;
let attendance = 85;

if (marks >= 40 && attendance >= 75) {

    console.log("Student Name:", name);
    console.log("Result: Pass");

    if (marks >= 90) {
        console.log("Grade: A+");
    } else if (marks >= 80) {
        console.log("Grade: A");
    } else if (marks >= 70) {
        console.log("Grade: B");
    } else {
        console.log("Grade: C");
    }

} else {
    console.log("Student Failed");
}









