// function greet() {
//     console.log("Hello JavaScript!");
// }

// greet();

// 2. Simple Function Expression

// const greet = function() {
//     console.log("Hello JavaScript");
// };

// greet();



// const a = () => {
//     console.log("Hii")
// };

// a()

// const add = (a,b) => {
//     console.log(a+b)
// };

// add(2,5)

// const Name=(myname="elina")=>{
//     console.log(myname)
// }
// Name()
// Name("Sushree")

// const squre=(a)=>{
//       return a*a
// }
// let result = squre(5)

// console.log(result)



// const num = (a) => {
//     let result = 0
//     for (let i = 1; i <= a; i++) {
        
//         result = result + i;
//     }
//     console.log(result);
// };
// num(5);

// practice questions

// 1. Square of a number

// const square= (a) => {
//     return a*a;

    

// }
// let res = square(5);
// console.log(res)

// 2. Cube of a number

// const cube = (b) => {
//     return b**3;

// }
// let res = cube(3);
// console.log(res)

// 4. Find the largest number
// const num = (a,b) => {
//     if (a>b){
//         return "a is largest"
//     }else if(b>a){
//         return "b is largest"
//     }else{
//         return "both are equal"
//     }

// };
// let res = num(20,25)
// console.log(res)


// 6. Sum of numbers from 1 to N
// const sum = (a) => {
//     let res = 0;
//     for(i=1;i<=a;i++){
//         res += i;
//     }
//     return res;
// }
// let res = sum(10)
// console.log(res)

// 7. Multiplication table

// const num = (a) => {
//     for(i=1 ; i<=10 ; i++){
//         console.log(a + "X" + i + "=" + a*i);
//     }
// };
// num(4)

// 8. Factorial of a number
// const factorial = (a) => {
//     let res = 1
//     for(i=1 ; i<=a ; i++){
//         res *= i
//     }
//     console.log(res)

// }
// factorial(6)


// 9. Count numbers from 1 to N
// const count = (a) => {
//     for (let i = 1; i <= a; i++) {
//         console.log(i);
//     }
// };

// count(5);

// 10. Sum of even numbers

// const even = (a) => {
//     let res = 0;
//     for(i=1 ; i<=a ; i++){
//         if(i % 2 == 0){
//             res += i;
//         }
//     }
//     console.log(res)

// }
// even(20)


//callback function
// const greet=(name,callback)=>{
//     console.log("hii",name)
//     callback("sushree")
// }
// const greet2=(a)=>{
//     console.log("Bye" ,a)
// }
// greet("elina",greet2)


//Higher order function
// const mul=(a)=>{
//     return(b)=>{
//         return a*b

//     }
// }
// const double = mul(5)
// console.log(double(6))


// (()=> {
//     console.log("Hello")
// })()


//Anonymous Function in JavaScript
// An Anonymous Function is a function that does not have a name.
// In simple words, a function without a name is called an anonymous function.

// setTimeout(()=>{
//     console.log("hii")
// },5000);


const greet=(name,mul,add)=>{
    let e=2
    let f=3
    console.log("hii",name)
    mul(2,4)
    add(e,f)
}
const greet2=(a,b)=>{
    console.log("multiplication" ,a*b)
}
const greet3=(c,d)=>{
    console.log("addition" ,c+d)
}
greet("elina",greet2,greet3)






