//Differneces between var, let and const
//1. var is function scoped, let and const are block scoped.
//2. var can be re-declared and updated, let can be updated but not re-declared, const cannot be updated or re-declared.
//3. var variables are hoisted to the top of their scope and initialized with undefined, let and const are hoisted but not initialized.

//variable re-declaration 
var x = 10; // var variable
console.log(x); //10

var x = 20; // re-declared var variable
console.log(x); //20
/*
//Let variable re-declaration
let FirstName = "Akhil";
console.log(FirstName); //Akhil
//Let re-declaration is not allowed 
let FirstName = "Sneha"; // This will cause a SyntaxError
console.log(FirstName); //Sneha 
*/
// const variable re-declaration
// const URL = "https://www.Twitter.com"; // const variable
// const URL = "https://www.Facebook.com"; // This will cause a SyntaxError


// var re-assignment
var Height = 5
console.log(Height); //5
Height = 6; // re-assigned var variable
console.log(Height); //6

//let re-assignment
let job = "STUDENT";
console.log(job); //STUDENT
job = "Tester"; // re-assigned let variable
console.log(job); //Tester

// const variable re-aassignment
const URL = "https://www.Twitter.com"; // const variable
URL = "https://www.Facebook.com"; // This will cause a SyntaxError
