let name = "Tony Stark";
console.log(name);
console.log(typeof name);

let age = 24;
console.log(age);
console.log(typeof age);

let result = true;
console.log(result);
console.log(typeof result);

let x = null;
console.log(x);
console.log(typeof x);

let y;
console.log(y);
console.log(typeof y);

let num = BigInt("123");
console.log(num);
console.log(typeof num);

let sym = Symbol("Hello!");
console.log(sym);
console.log(typeof sym);

const pi = 3.14;
//Constant values cannot be redefined.
console.log(pi);
console.log(typeof pi);

{
	let x = 5;
	console.log(x);
}
{
	let x = 10;
	console.log(x);
}