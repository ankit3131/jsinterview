const students = [
    { id: 1, name: "Ankit", marks: 75 },
    { id: 2, name: "Rahul", marks: 45 },
    { id: 3, name: "Priya", marks: 90 },
    { id: 4, name: "Amit", marks: 55 },
    { id: 5, name: "Neha", marks: 85 }
];

// gretor then 60 marks
let marks = students.filter((key) => {
    return key.marks >= 60
})
console.log("filter" , marks)

// studnet name
let names = students.map((key) => {
    return {
        name:key.name
    }
})
console.log("names" , names)

// average student
let average = students.reduce((accum ,key) => {
    accum = accum + key.marks
   return accum;
},0)

let totalaverage = average/students.length;
console.log("average" ,totalaverage)

// student scored 90
let scored = students.filter((key) => {
    return key.marks>=90
})
console.log("scored", scored)
// Requirements:
// 1. Find students who scored more than 60 marks.
// 2. Create a new array containing student names.
// 3. Calculate the average marks of all students.
// 4. Check whether any student has scored 90 marks.