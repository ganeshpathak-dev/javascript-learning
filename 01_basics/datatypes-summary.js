// kis tarah se data ko mem me rkkha jata hai aur kaise access kiya jata hai uske hisab se datatypes to prakar ke hote hain
// primitive and non primitive(refrence type)


// PRIMITIVE 
// 7 TYPES -> String,Number, Boolean, null, undefined, Symbol(unique banane ke liye),Bigint
// const id = Symbol('123')
// const id1 = Symbol('123');
// console.log(id==id1); // false aayega 

// const bigNumber = 35353453246345n // last me n likha ab wo bigint ho gaya
// js is dynamically typed language

// Refrence type
// mem me direct inka refrence allocate krte hain

// Array, Objects, Functions

// const heroes = ["Hanuman","Ram"];
// let myObj = {
//     name: "ganesh",
//     age: 22,
// }

// const myFunction = function(){
//     console.log("Hello World");
// }



// memory

// Stack(primmitive) copy change hota hai
// Heap(Non-primitive) main change hota hai

let myYtName = "ganeshdotcom"
let anothername = myYtName
anothername = "chaiaurcode"
console.log(myYtName);
console.log(anothername);


let userOne = {
    email: "ganesh",
    upi: "user@ybl"
}

let userTwo = userOne

userTwo.email = "ganeshpathak"

console.log(userOne);
console.log(userTwo);

