function callback(){
    console.log("The sum is calculated.");
}

const sum = (a, b, callback) => {
    let result = a+b;
    console.log("Sum is: " + result);
    callback();
}

sum(3, 4, callback);