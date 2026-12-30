const users = [
  { name: "Ankit", email: "ankit@gmail.com", age: 25 },
  { name: "", email: "rahul@gmail.com", age: 17 },
  { name: "Priya", email: "", age: 22 },
  { name: "Amit", email: "amit@gmail.com", age: 30 }
];

// let validation = users.filter((key) => {
//     let obj = {};
//     if(key.name !== '' && key.email !== '' && key.age >=18) {
//         debugger;
//     obj = key
//     return obj;
//     }
// })
// console.log(validation);

// // output:-

// [
//   { name: 'Ankit', email: 'ankit@gmail.com', age: 25 },
//   { name: 'Amit', email: 'amit@gmail.com', age: 30 }
// ]


// -------------------

// let validation = users.filter((key) => key.name !== '' && key.email !== '' && key.age>=18);
// console.log(validation);

// // output:-

// [
//   { name: 'Ankit', email: 'ankit@gmail.com', age: 25 },
//   { name: 'Amit', email: 'amit@gmail.com', age: 30 }
// ]


// Requirements:
// 1. Find users whose name is not empty.
// 2. Find users whose email is not empty.
// 3. Find users whose age is 18 or above.
// 4. Return only valid users.
// 5. Do not modify the original array.