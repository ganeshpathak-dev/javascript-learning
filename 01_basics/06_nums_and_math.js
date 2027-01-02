const score = 400

const balance = new Number(100)
// console.log(balance)

// console.log(balance.toString().length);
// console.log(balance.toFixed(1));

const otherNum = 123.86

// console.log(otherNum.toPrecision(4));

const hundereds = 100000;
// console.log(hundereds.toLocaleString('en-IN'));

// **********MATHS************
// console.log(Math);
// console.log(Math.abs(-5));
// console.log(Math.round(4.6));
// console.log(Math.ceil(5.4));
// console.log(Math.floor(5.4));
// console.log(Math.min(4,5,9,5));
// console.log(Math.max(5,6,4,8));

console.log(Math.random()); // 0 aur 1 ke beech
console.log(Math.random()*10+1); //0.04 hai to 0 aa jayega isliye +1 kar dete h
console.log(Math.floor(Math.random()*10)+1);

const min = 10;
const max = 20;

console.log(Math.floor(Math.random()*(max-min+1))+min); // range me value deta hai
