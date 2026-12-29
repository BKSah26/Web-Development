var prompt = require('prompt-sync')();
function welcome(name){
	console.log(`Hello ${name}!`);
	console.log("Welcome to Mt Olympus!");
}
let Name = prompt("Please enter your name: ");
welcome(Name);

// Sum of 2 Numbers
function sum(x, y){
	let s=x+y;
	return s;
}
let ans = sum(3, 2);
console.log("Sum is: " + ans);

// Another way to declare a function
var diff = function(a, b){
	return a-b;
}
ans = diff(3, 2);
console.log("Difference is: " + ans);

// Arrow Functions
let mul = (a, b)=>{
	return a*b;
}
ans = mul(1, 2);
console.log("Product is: " + ans);

const print = () =>{
	console.log("This is an Arrow function");
}
print();

(function(){
	console.log("This is an Immediately Invoked Function Expression (IIFE)");
})();