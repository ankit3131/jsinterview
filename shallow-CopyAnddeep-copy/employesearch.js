const employees = [
  { id: 1, name: "Ankit", department: "IT", salary: 45000 },
  { id: 2, name: "Rahul", department: "HR", salary: 35000 },
  { id: 3, name: "Amit", department: "IT", salary: 50000 },
  { id: 4, name: "Priya", department: "Finance", salary: 40000 },
  { id: 5, name: "Neha", department: "HR", salary: 38000 },
  { id: 6, name: "Ankur", department: "IT", salary: 55000 }
];

// old approch

// const includes = employees.filter((key) => key.name.toLowerCase().includes("An".toLowerCase()));

// const filterList = includes.filter((key) => key.department === "IT" && key.salary > 40000)
// console.log(filterList)

// Chatgpt approch


// Requirements
// Your application must:
// 1. Search employees whose names contain "An" (case-insensitive).
// 2. Filter employees belonging to the "IT" department.
// 3. Display only employees whose salary is greater than ₹40,000.
// 4. Return the final matching employee list.
// 5. Do not modify the original API data.