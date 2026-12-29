const employees = [
  { id: 1, name: "Ankit", department: "IT", salary: 45000 },
  { id: 2, name: "Rahul", department: "HR", salary: 35000 },
  { id: 3, name: "Amit", department: "IT", salary: 50000 },
  { id: 4, name: "Priya", department: "Finance", salary: 40000 },
  { id: 5, name: "Neha", department: "HR", salary: 38000 },
  { id: 6, name: "Ankur", department: "IT", salary: 55000 }
];

let count = 1;
let result = employees.reduce((acc , item)  => {
if(!acc[item.department]) {
  acc[item.department] = {
    totalSalary:0,
    employeeCount: 0
  }
}

acc[item.department].totalSalary += item.salary
acc[item.department].employeeCount += count;
return acc;
}, {})
console.log(result)



//   obj-- [
//   IT: [
//     { id: 1, name: 'Ankit', department: 'IT', salary: 45000 },
//     { id: 3, name: 'Amit', department: 'IT', salary: 50000 },
//     { id: 6, name: 'Ankur', department: 'IT', salary: 55000 }
//   ],
//   HR: [
//     { id: 2, name: 'Rahul', department: 'HR', salary: 35000 },
//     { id: 5, name: 'Neha', department: 'HR', salary: 38000 }
//   ],
//   Finance: [ { id: 4, name: 'Priya', department: 'Finance', salary: 40000 } ]
// ]


//   IT: {
//     totalSalary: 150000,
//     employeeCount: 3
//   },
//   HR: {
//     totalSalary: 73000,
//     employeeCount: 2
//   },
//   Finance: {
//     totalSalary: 40000,
//     employeeCount: 1
//   }
// }

// Requirements:
// 1. Group employees by department.
// 2. Calculate total salary for each department.
// 3. Calculate the number of employees in each department.
// 4. Use reduce().
// 5. Do not modify the original array.