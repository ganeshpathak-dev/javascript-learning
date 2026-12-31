const name = "Ganesh"
const repocount = 5

//console.log(name+repocount+" value");

console.log(`my name is ${name} and my repo count is ${repocount}`);


const myName = new String("jai-pathak-ji")
 console.log(myName[0]);
 console.log(myName.__proto__);

console.log(myName.length);
console.log(myName.toUpperCase());
console.log(myName.charAt(2)); // 2 id=ndex pe kaun sa charater hai batayega
console.log(myName.indexOf('t')); // t char ka index batayega

const newString = myName.substring(0,3)
console.log(newString);

const anotherString = myName.slice(-8,5)
console.log(anotherString);

const newStringOne = "   ganesn   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://ganesh.com/ganesh%20pathak"

console.log(url.replace('%20','-'))

console.log(url.includes('ganesh'))

console.log(myName.split('-'))
