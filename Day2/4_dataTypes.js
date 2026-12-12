// 2 types of Data in JS
//Primitive and Non-Primitive(complex)

//1) Primitive Data types
//Primitive data types are immutable, meaning their values cannot be changed once they are created. 
//When a primitive value is assigned to a variable, the variable holds the actual value itself, rather than a reference to an object in memory. 
//When a primitive value is passed as an argument to a function, a copy of the value is passed, rather than a reference to the original value.

let FirstName = "Sneha"; // string
console.log(typeof(FirstName)); //string

let x = 1234; // Number 
console.log(typeof(x)); //

let Box = null; 
console.log(typeof(box)); 

let booleanVar = false;
console.log(typeof(booleanVar)); 

let LastName;
console.log(typeof(LastName));

let mySymbolVar = Symbol('hello'); // instance is unique and immutable 
console.log( typeof(mySymbolVar) )

