// Variables declaration types in JS
// Variable is simply the name of storage location in memory that can hold a value.

// Global scope variable
// Local scope variable
/*Rules for naming variables in JS
1. Variable names can contain letters, digits, underscores, and dollar signs.
2. Variable names must begin with a letter, underscore, or dollar sign. 
*/

console.log("Local variable ->  Declared within a block or the function")
console.log("Global variable -> declared anywhere in the program and are accessible from any of the functions throughout the program")

function xyz()
{
    var a = 10; //local variable
    console.log(a); //10
}
xyz();

var b = 20; //global variable
console.log(b); //20


/* How to declare variables in JS

Syntax: Keyword Var_name = value;
*/

//1. var
var length = 100; // var keyword declartion
console.log("Length is " + length); //100

//2. let
let FirstName = "Sneha"; // let keyword declartion
console.log(FirstName); //Sneha

//3. const
const Google_URL = "https://www.google.com"; // const keyword declartion
console.log(Google_URL); //https://www.google.com

