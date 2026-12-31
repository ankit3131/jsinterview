const departments = [
    {
        name: "IT",
        employees: ["Ankit", "Rahul"]
    },
    {
        name: "HR",
        employees: ["Priya", "Neha"]
    },
    {
        name: "Sales",
        employees: ["Amit", "Ravi"]
    }
];
let result = departments.flatMap((key) => {
    return key.employees
})

console.log(result);

// ["Ankit", "Rahul", "Priya", "Neha", "Amit", "Ravi"]