const departments = [
    {
        department: "IT",
        employees: [
            { name: "Ankit", salary: 45000 },
            { name: "Rahul", salary: 30000 }
        ]
    },
    {
        department: "HR",
        employees: [
            { name: "Priya", salary: 50000 },
            { name: "Neha", salary: 35000 }
        ]
    },
    {
        department: "Sales",
        employees: [
            { name: "Amit", salary: 25000 },
            { name: "Ravi", salary: 55000 }
        ]
    }
];

//// fltMap use
let employee = departments.flatMap((key) => {
    return key.employees;
})
console.log("employee" , employee);

/// greator then salary 
let salary = employee.filter((key) => {
    return key.salary >= 40000
})

// total salary use
let totalSalary = employee.reduce((accum , key) => {
return accum + key.salary;
},0)
console.log("salary" , totalSalary)

// uppercase on map
let uppercase = employee.map((key) => {
    return {
        ...key , 
        name:key.name.toUpperCase()
    }
})
console.log("uppercase" , uppercase)
// Requirements
// 1. Create one array containing all employee names from every department.
// 2. Find employees whose salary is greater than ₹40,000.
// 3. Calculate the total salary of all employees.
// 4. Create a new array containing employee names in uppercase.