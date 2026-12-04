// const user = {
// name : "Ankit",
// }
// let child = Object.create(user);
// console.log(child.name)

// console.log(child === user)
// console.log(Object.getPrototypeOf(child) === user)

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

// const parent = {
//     city: "Noida"
// };

// const child = Object.create(parent);

// child.city = "Delhi";

// console.log(child.city);
// console.log(parent.city);
// console.log(child.hasOwnProperty("city"));

// Delhi , this was change value in child
// Noida , this value not changes on self value from parent
// true , actually this value changed child.city = "delhi" so condtion will be true

// const parent = {
//     city: "Noida"
// };

// const child = Object.create(parent);

// child.city = "Delhi";

// delete child.city;

// console.log(child.city);
// console.log(child.hasOwnProperty("city"));

// "Noida" , becuase i have delete child.city
// "False" , becuase delete was remove will be target parents

// const user = {
//     name: "Ankit"
// };

// const employee = {
//     salary: 45000
// };

// Object.setPrototypeOf(employee, user);

// console.log(employee.salary);
// console.log(employee.name);
// console.log(Object.getPrototypeOf(employee) === user);

// output:- 45000
// "Ankit"
// true , becuase this get property was show

// function user(user , name) {
//     this.names = name;
//     this.users = user
// }
// const user1 = new user("Ankit" , "Noida")
// console.log(user1);

// User { name: "Ankit", city: "Noida" }

// function User(name) {
//     this.name = name;

//     this.greet = function() {
//         return "Hello " + this.name;
//     };
// }

// const user1 = new User("Ankit");
// const user2 = new User("Rahul");

// console.log(user1.greet === user2.greet);

// true

function getDetails(name , salary , department) {
this.name = name;
this.salary = salary;
this.department = department;
}

const user1 = new getDetails("Ankit" , 45000 ,"Frontend")
const user2 = new getDetails("Rahul" , 50000 ,"Backend")

console.log(user1);
console.log(user2)
