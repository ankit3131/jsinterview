const employees = [
  { id: 1, name: "Ankit" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Amit" },
  { id: 4, name: "Priya" },
  { id: 5, name: "Neha" },
  { id: 6, name: "Ravi" },
  { id: 7, name: "Karan" },
  { id: 8, name: "Pooja" },
  { id: 9, name: "Sumit" },
  { id: 10, name: "Rani" },
  { id: 11, name: "Vikas" },
  { id: 12, name: "Sneha" }
];

let currentPage = 2;
let pageSize = 5;
let firstindex = 5;
let endindex = 5;
endindex = firstindex + pageSize;
let totalpages = Math.ceil(employees.length/ pageSize);
console.log("totalpage---", totalpages)
    let pagnation = employees.slice(firstindex , endindex);
console.log("pagnation", pagnation);
// output:-
// {
//   currentPage: 2,
//   pageSize: 5,
//   startIndex: 5,
//   endIndex: 10,
//   totalPages: 3,

//   paginatedEmployees: [
//     { id: 6, name: "Ravi" },
//     { id: 7, name: "Karan" },
//     { id: 8, name: "Pooja" },
//     { id: 9, name: "Sumit" },
//     { id: 10, name: "Rani" }
//   ]
// }
// Requirements:
// 1. Display 5 employees per page.
// 2. Display employees for page 2.
// 3. Calculate the total number of pages dynamically.
// 4. Use slice().
// 5. Do not modify the original array.