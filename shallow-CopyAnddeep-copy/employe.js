const employees = [
  {
    id: 1,
    name: "Ankit",
    salary: 40000,
    department: "IT",
    skills: ["React", "JavaScript"]
  },
  {
    id: 2,
    name: "Rahul",
    salary: 35000,
    department: "HR",
    skills: ["Communication"]
  },
  {
    id: 3,
    name: "Amit",
    salary: 45000,
    department: "IT",
    skills: ["JavaScript", "Node.js"]
  }
];

const employee = employees.map((key) => {
    if(key.id === 1) {
    return {
        ...key ,
  name:"Ankit kumar",
  salary:50000,
  skills:[...key.skills , "Node.js"]
    }
}
else if(key.id === 2) {
    return {
        ...key , 
      department:"Finance"
    }
}
return key;
})
console.log(employee);

// output:-

// [
//   {
//     id: 1,
//     name: 'Ankit kumar',
//     salary: 50000,
//     department: 'IT',
//     skills: [ 'React', 'JavaScript', 'Node.js' ]
//   },
//   {
//     id: 2,
//     name: 'Rahul',
//     salary: 35000,
//     department: 'Finance',
//     skills: [ 'Communication' ]
//   },
//   {
//     id: 3,
//     name: 'Amit',
//     salary: 45000,
//     department: 'IT',
//     skills: [ 'JavaScript', 'Node.js' ]
//   }
// ]

// Requirements:
// 1. Update employee ID 1 name to "Ankit Kumar".
// 2. Increase their salary to 50000.
// 3. Add "Node.js" to their skills.
// 4. Update employee ID 2 department to "Finance".
// 5. Keep the original API data unchanged.
// 6. Return a new updated employee array.