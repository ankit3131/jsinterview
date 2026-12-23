// Two data types

// primitve data type and nonprimtive data type

// primitve type:- immutable and can not modify value , Copies by values
// example:-
// let a = 20;
// b = a
// b= 30
// console.log(a)
// console.log(b)

//  output- 10 , 20 

// non-primtive type:- mutable and can be modify value , copies by refrence
// // example:-
// let user = {
//     name:'Ankit',
//     age:25
// }

// let user1 = user;
// user1.name = 'Yas Pal' 
// console.log(user.name)
// console.log(user1.name)

// both output:= 'Yas Pal' , becuase call by refrence , same memory use

// const user = {
//     name:'Ankit',
//     address:{
//         cit:'Noida'
//     }

// }
// const  copy = {...user}

// copy:address = {
// city : 'Delhi'
// }

// console.log(user.address.city)
// console.log(copy.address.city)

// Ouput:- 'Noida' , 'Delhi'

// const employee = {
//   name: "Ankit",
//   salary: 40000,
//   department: "IT"
// };


// const Copied = {...employee};
// Copied.name = 'Rahul'
// Copied.salary = 50000
// Copied.department = 'IT'

// console.log('Original :', employee);
// console.log('Copied :' , Copied);
// // output:-
// Original:
// {
//   name: "Ankit",
//   salary: 40000,
//   department: "IT"
// }

// Copied:
// {
//   name: "Rahul",
//   salary: 50000,
//   department: "IT"
// }

// const employee = {
//   name: "Ankit",
//   salary: 40000,
//   address: {
//     city: "Noida",
//     state: "UP"
//   }
// };

// const Updated = {
//     address:{
// ...employee.address
// }};
// Updated.name = 'Rahul'
// Updated.address.city = 'Delhi'
// console.log('Updated:-', employee);

// console.log(Updated.address.city  === employee.address.city)
// console.log(employee.name === Updated.name)
// console.log("employee" , employee.address.city)
// true
// output:-
// Updated {
//   name: 'Rahul',
//   salary: 40000,
//   address: { city: 'Delhi', state: 'UP' }
// }

// Becuase, this is a object is call by refrence so we are use ... shallow copy first top work  nested object will be not work

// const employee = {
//   name: "Ankit",
//   skills: ["React", "JavaScript"],
//   address: {
//     city: "Noida"
//   }
// };

// const copy = { ...employee };

// copy.name = "Rahul";
// copy.skills.push("Node.js");
// copy.address.city = "Delhi";

// console.log("Original Name:", employee.name);
// console.log("Original Skills:", employee.skills);
// console.log("Original City:", employee.address.city);

// console.log("Copy Name:", copy.name);
// console.log("Copy Skills:", copy.skills);
// console.log("Copy City:", copy.address.city);

// output:-
// "Ankit"
// ["React", "JavaScript", "Node.js"]  //this is shallow copy work on first
// "Delhi" //shallow copy on same not nested object

// "Rahul" // shallow copy on top
//  ["React", "JavaScript", "Node.js"] 
// "Delhi" //shallow copy on same not nested object

// let employee = {
//   name: "Ankit",
//   skills: ["React", "JavaScript"],
//   address: {
//     city: "Noida"
//   }
// };

// const copy = {
//   ...employee,
//   skills: [...employee.skills],
//   address: { ...employee.address }
// };

// copy.name = "Rahul";
// copy.skills.push("Node.js");
// copy.address.city = "Delhi";

// console.log(employee);
// console.log(copy);

// output:-
// {
//   name: 'Ankit',
//   skills: [ 'React', 'JavaScript' ],
//   address: { city: 'Noida' }
// }
// {
//   name: 'Rahul',
//   skills: [ 'React', 'JavaScript', 'Node.js' ],
//   address: { city: 'Delhi' }
// }

// const employee = {
//   name: "Ankit",
//   address: {
//     city: "Noida",
//     location: {
//       area: "Sector 62"
//     }
//   }
// };

// const copy = {
//   ...employee,
//   address: {
//     ...employee.address
//   }
// };

// copy.address.city = "Delhi";
// copy.address.location.area = "Sector 18";

// console.log(employee.address.city);
// console.log(employee.address.location.area);

// 
// const employees = [
//   {
//     id: 1,
//     name: "Ankit",
//     department: "IT",
//     skills: ["React", "JavaScript"],
//     address: {
//       city: "Noida",
//       state: "UP"
//     }
//   },
//   {
//     id: 2,
//     name: "Rahul",
//     department: "HR",
//     skills: ["Communication", "Management"],
//     address: {
//       city: "Delhi",
//       state: "Delhi"
//     }
//   }
// ];
// const copy = {...employees ,
//               address: {
//                 ...employees.address
//               }
//             }

// copy[0].name = "Ankit Kumar";
// copy[0].skills.push("Node.js")
// copy[0].address.city = "Greator Noida"
// console.log(copy[0])

const employees = [
  {
    id: 1,
    name: "Ankit",
    department: "IT",
    skills: ["React", "JavaScript"],
    address: {
      city: "Noida",
      state: "UP"
    }
  },
  {
    id: 2,
    name: "Rahul",
    department: "HR",
    skills: ["Communication", "Management"],
    address: {
      city: "Delhi",
      state: "Delhi"
    }
  }
];
const copy = employees.map((key) => {
  if (key.id === 1) {
    return {
      ...key,
      name: "Ankit Kumar",
      skills: [...key.skills, "Node.js"],
      address: {
        ...key.address,
        city: "Greater Noida"
      }
    };
  }

  return key;
});

console.log(copy);



// console.log(copy)

// When a user edits an employee, you must:
// 1. Create a copy of the employees array.
// 2. Update employee id: 1 name to "Ankit Kumar".
// 3. Add "Node.js" to their skills.
// 4. Change their city to "Greater Noida".
// 5. Keep the original API data unchanged.