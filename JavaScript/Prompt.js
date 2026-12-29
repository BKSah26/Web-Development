var prompt = require('prompt-sync')();
let num = prompt("Enter a number: ");
if (num%5 == 0){
	console.log("Number is divisible by 5.");
}
else{
	console.log("Number is not divisble by 5.");
}