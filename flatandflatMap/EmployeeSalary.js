const employees = [
    { id: 1, name: "Ankit", salary: 25000 },
    { id: 2, name: "Rahul", salary: 45000 },
    { id: 3, name: "Priya", salary: 35000 },
    { id: 4, name: "Amit", salary: 20000 },
    { id: 5, name: "Neha", salary: 50000 }
];

// Requirements:
// 1. Find all employees whose salary is greater than 30,000.
// 2. Create a new array containing only employee names.
// 3. Calculate the total salary of all employees.

// salary condtion use salary
let filter = employees.filter((key) => {
    if(key.salary >= 30000) {
        key;
    }
    return key
})
console.log(filter)

// employe names
let name = filter.map((key) => {
return {
    name:key.name
}
})
console.log('name' , name)

// total salary
let totalsalary = employees.reduce((accum , key) => {
accum = accum + key.salary;

return accum
},0)

console.log("totalsalary", totalsalary)