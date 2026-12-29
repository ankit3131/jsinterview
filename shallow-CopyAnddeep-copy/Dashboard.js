const employees = [
  { id: 1, name: "Ankit", department: "IT", salary: 45000 },
  { id: 2, name: "Rahul", department: "HR", salary: 35000 },
  { id: 3, name: "Amit", department: "IT", salary: 50000 },
  { id: 4, name: "Priya", department: "Finance", salary: 40000 },
  { id: 5, name: "Neha", department: "HR", salary: 38000 },
  { id: 6, name: "Ankur", department: "IT", salary: 55000 }
];


let result = employees.reduce((acc , item)  => {
if(!acc[item.department]) {
  acc[item.department] = [];
}
return acc;
}, {})
console.log(result)
//  let obj = {};
// let arr1 = employees.map((key) => {
//   if(!obj[key.department]) {
// obj[key.department] = []
// }

//   obj[key.department].push(key)

// return obj;
// })
// console.log("obj--" , obj)


// Requirements:
// 1. Group employees by department.
// 2. Calculate total salary for each department.
// 3. Calculate the number of employees in each department.
// 4. Use reduce().
// 5. Do not modify the original array.