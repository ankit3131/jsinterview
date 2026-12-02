// const user = {
// name : "Ankit",
// }
// let child = Object.create(user);
// console.log(child.name)

// console.log(child === user)
// console.log(Object.getPrototypeOf(child) === user)

<<<<<<< Updated upstream
// const parent = {
//     age: 28
// };

// const child = Object.create(parent);

// child.name = "Ankit";

// console.log(child.hasOwnProperty("age"));
// console.log(child.hasOwnProperty("name"));
// console.log("age" in child);
// console.log("name" in child);

// false , this not own prpoerty
// true ,  this not prpoerty
// false , in condtion prpoerty check
// true , in condtion prpoerty check

// const parent = {
//     greet() {
//         return "Hello";
//     }
// };

// const child = Object.create(parent);

// child.greet = function() {
//     return "Hi";
// };

// console.log(child.greet());
// console.log(parent.greet());
// console.log(child.hasOwnProperty("greet"));


// "Hi" , because this property directly to child
// "Hello" , because this property self parent
//  true , this property not inherited but own property

const parent = {
    city: "Noida"
};

const child = Object.create(parent);

child.city = "Delhi";

console.log(child.city);
console.log(parent.city);
console.log(child.hasOwnProperty("city"));

// Delhi , this was change value in child
// Noida , this value not changes on self value from parent
// true , actually this value changed child.city = "delhi" so condtion will be true
=======
// output:- false , console.log(child === user) becuase diffrent refrence note:- (let child === user) true same refrence.
// ouput:- true , console.log(Object.getPrototypeOf(child) === user) this protoype child points refernce object

const user = {
    name: "Ankit"
};

const child = Object.create(user);

child.city = "Noida";

console.log(child.hasOwnProperty("name"));
console.log(child.hasOwnProperty("city"));
console.log("name" in child);

// true diffrent object but same propoerty
// true same propoerty
// not clear
>>>>>>> Stashed changes
