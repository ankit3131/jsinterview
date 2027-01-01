//////////// reversestring

// let string = "edcba";
// let arr = string.split("");
// let arr1 = [];
// for(let i=arr.length-1;i>=0;i--) {
// arr1.push(arr[i])
// }
// let string1 = arr1.join("");
// console.log(string1);

///////////// reverse string abcde in loop//////////////////////////////////

/////////// duplicate(1)
// let arr = [1,1,1,1,2,2,2,2,3,3,3,3,4];
// let arr1 = [];
// for(let i=0;i<arr.length;i++) {
// if(arr[i] !== arr[i+1]) {
// arr1.push(arr[i])
// }
// }
// console.log(arr1);

//////////duplicate number[ 1, 2, 3,4]//////////////////////////////////


/////////// duplicate(2)
// let arr = [1,2,1,1,2,3,4];
// let arr1 = [];
// for(let i=0;i<arr.length;i++) {
//     for(let j=0;j<arr.length;j++) {
//         if(!arr1.includes(arr[j])) {
//             arr1.push(arr[j])
//         }
//     }
// }
// console.log(arr1);

//////////duplicate number[ 1, 2, 3 ,4]//////////////////////////////////


///////////Count duplicate elements

// let arr = [1,1,1,2,2,2,3,3,3,4];
// let arr1 = [];
// for(let i=0;i<arr.length;i++) {
//    for(let j=i+1;j<arr.length;j++){
//     if(arr[i]===arr[j] && !arr1.includes(arr[j])) {
//        arr1.push(arr[j])
//     }
//    } 
// }
// console.log(arr1);

/////////////////// second largest number ///////////////////////////////

// function arr(arr1) {
//     let max = 0;
//     for(let i=0;i<arr1.length-1;i++) {
// if(arr1[i] > max) {
//     max = arr1[i]
// }
//     }
//     return max;
// }
// console.log(arr([1,5,4,3,6]));

/////////////// 5 number //////////////////////////////////////////////

///// common string //////

// function string(arr) {
//     let char = arr.split("");
//     let arr1 = [];
//     // console.log(char);
// for(let i=0;i<char.length;i++) {
//     if(char[i] === char[i+1]) {
//         continue;
//     }
//     else {
//     arr1.push(char[i])
//     }
// }
// return arr1;
// }
// let common = string("ankiit");
// console.log(common)

//////////////// ankit ///////////////////////////////////////

//////// count number ///////

// function number(countnumber) {
//     let max = 1;
//     let min = 0;
// for(let i=0;i<countnumber.length;i++) {
//     if(countnumber[i] === countnumber[i+1]) {
// max++;
//     }
//     else if(max>min) {
// min = max;
// max = 0;
//     }
// }
// return min;
// }
// let count = number([1,1,1,3,3,1,1,3]);
// console.log(count);

///////////// output:- 3 //////////////////////////////////////


//////// firststring remove ///////
// function firstring(char) {
//     let firststring = char.split("")
//     // console.log(firststring);
// for(let i=0;i<firststring.length;i++) {
//     let arr1 = firststring.splice(i , 1)
//    let strings =  firststring.join("");
// // console.log(firststring);
//     // if(firststring.slice(1 , 2))
//         // reverse.push(firststring);
//     // console.log(firststring)
// return strings;
// }

// }
// let string = firstring("aankit");
// console.log(string);

///////// output:- "ankit"  ///////////////////////////////////

///////////missing number 

// function missing(arr) {
//       let missing = [];
//     for(let i=0;i<arr.length;i++) {
//         for(let j=0;j<arr.length;j++) {
//             if(arr[i] < arr[j]) {
//                 let temp = arr[i];
//                 arr[i] = arr[j];
//                 arr[j] = temp;
//             }
            
//         }
//     }
//     let count = 0;
  
//     for(let i=0;i<6;i++) {
// for(let i=0;i<arr.length;i++) {
//     if(count[i] !== i) {
// missing.push(i)
//     }
// }
//     }
//     return missing;
//     }
// let num = missing([0,7,4,5,6,4]);
// console.log(num)


///output:- 2
// function count(arr1) {
//     let min = 1;
//     let max = 0;
// for(let i=0;i<arr1.length;i++) {
//     if(arr1[i] === arr1[i+1]) {
//         min++;
//     }
//     else if(min>max) {
// max = min;
// min = 0;
//     }

   
//     // console.log(arr1[i])
// }

// max++;
//  return max;
// }
// let arr = count([0,0,1,1,1,1,1,1,2,4,1,1,1,1,1]);
// console.log(arr);

////outout:-3
// function output(count){
//      let value = [];
// for(let i=0;i<count.length;i++) {
   
//     if(count[i] >= 30) {
// value.push(count[i])
//     }
// }
// return value;
// }
//     let arr = output([10, 5, 20, 10, 30, 5, 40, 20, 50]);
//     console.log(arr);


//////////// output:-[30, 40, 50]; ////////////////////////////////////

//////output:-4
// function duplicatee(max) {
//     let value = [];
// for(let i=0;i<max.length;i++) {
//     for(let j=i+1;j<max.length;j++) {
//         if(max[i] === max[j] && !value.includes(max[i])){
// value.push(max[i]);
//         }
//     }
// }
// return value
// }
// const arr = duplicatee([4, 2, 7, 4, 2, 8, 7, 9, 4, 8]);
// console.log(arr);

////////////// output:- [ 4, 2, 7, 8 ]; ////////////////////////////////

// function greater(max) {
// let value = [];
// for(let i=0;i<max.length;i++) {
//     if(max[i] > max[i+1]){
//         value.push(max[i])
//     }
//     console.log(max[i])
// }
// return value;
// }
// const arr = greater([5, 2, 8, 1, 9, 3, 7, 4]);
// console.log(arr);

///////////////////// output:- [ 5, 8, 9, 7 ] ////////////////////////////////

// function less(min){
// let value = [];
// for(let i=0;i<min.length;i++) {
//     if(min[i] > min[i+1]) {
//         value.push(min[i])
//     }
// }
// return value;
// }
// const arr = less([3, 8, 2, 10, 5, 7, 12, 1]);
// console.log(arr);

///////////////////// output:- [ 8, 10, 12 ]     ////////////////////////////////

// function arr(unique) {
//     let uniques = [];
//     for(let i=0;i<unique.length;i++) {
//         if(!uniques.includes(unique[i])) {
// uniques.push(unique[i])
//         }
//     }
//     return uniques;
// }
// let str = arr(['a','n','k','k','k','i','i','t']);
// console.log(str)

////////////////output:- [antkit]

// function string(str) {
// let count = 0;
// let string = '';
//     for(let i=0;i<str.length;i++) 
//     {
//         let arr = str[i].split(' ');
//         // console.log(arr);
//         if(arr.length>count) {
//             count = arr.length;
//             string = str[i];
//         }
//     }
//     return string , count;
// }
//  let arr = string(["alice and bob love leetcode", "i think so too", "this is great thanks very much very much"]);
//  console.log(arr);
 ////// this is great thanks very much ///////////////ouptput

//  function count(missing){
//     let count = 0;
//     let arr = [];
// for(let i=0;i<missing.length;i++) {
//     if(missing[i] === count) {
// break;
//     }
//     else {
// arr.push(missing[i                                            ]);
//     }
// }
// return arr;
//  }
// let arr = count([1,1,1,0,0,0]);
// console.log(arr)



///////////// second last updated////////

// let count = function (arr) {
//   let add = [];
//   let count = 0;
// for(let i=0;i<arr.length;i++) {
   
//     let temp;
//     for(let j=i;j<arr.length;j++) {
//       //   console.log(arr[j])
//         debugger;
//         if(arr[i] >= arr[j]) {
//          debugger;
//            temp = arr[i];
//            arr[i] = arr[j];
//            arr[j] = temp; 
//         }
//     }
 
// }
//   add.push(arr); 
// //   return add;

// for(let i=0;i<arr.length-1;i++) {
//    count = arr[i];
// }
// return count;
// }
// let arr = count([10, 50, 20, 80, 30]);
// console.log(arr)

// second last 50;
// let arr1 = function (arr) {
//    let duplicate = [];
//    for(let i=0;i<arr.length;i++) {
//       if(!duplicate.includes(arr[i])) {
// duplicate.push(arr[i])
//       }
//    }
//    return duplicate;
// }
// let arr = [1,2,3,2,4,1,5];
// console.log(arr1(arr));
// otuput:- [1,2,3,4,5];


/////////////
// let paligram = function (string) {
//     let logical = false;
// for(let i=0;i<string.length/2;i++) {
//     if(string[i] === string[string.length - 1 - i]) {
// logical = true;
//     }
// }
// return logical;
// }
// let paligrams = "madam";
// console.log(paligram(paligrams))

/////////////

// let arr1 = [1,0,0,3,4];
// let total = [];
// let arr = [];
// let arr2 = [];
// for(let i=0;i<arr1.length;i++) {
//     if(arr1[i] !== 0) {
//         arr.push(arr1[i]);
//     }
//     else {
// arr2.push(arr1[i]);
//     }

// }
//   total = [...arr , ...arr2]
// console.log(total);

// output:-[0,0,1,3,4];

/////////////////////
// let arr1 = [1,2,2,3];
// let arr2 = [2,1];
// let arr = [];
// for(let i=0;i<arr1.length;i++) {
//     for(let j=0;j<arr2.length;j++) {
//         debugger;
// if(arr1[i] === arr2[j]) {
// arr.push(arr1[i])
// break;
// }
//     }
// }
// console.log(arr);

// output:- [1,2,2]

// const str = "aabcdeb";
// let arr = [];

// let split = str.split("");
// for(let i=0;i<split.length;i++){
//     if(!arr.includes(split[i])) {
// arr.push(split[i]);
//     }
// }
// let string = arr.toString("");
// console.log(string);
// console.log(split);

// output:-"abcde"


// let arr =  [1,2]
// let arr1 = [3,4]
// let total = [];
// for(let i=0;i<arr.length;i++) {
//     for(let j=0;j<arr1.length;j++) {
//         if(i === j) {
//         let add = arr[i] + arr1[j]
// total.push(add);
//         }
//     }
// }
// console.log(total);
// output:- [4,6]

// let keyName = ["daniel","daniel","daniel","luis","luis","luis","luis"];
// let keyTime = ["10:00","10:40","11:00","09:00","11:00","13:00","15:00"];
// let str = keyName.map((value) => {
//     let obj = {};
//     if(!obj[value]) {
//         obj[value] = [];
//     }
//     return obj
// })
// console.log(str);

  //  output:- {
//   daniel: [ '10:00', '10:40', '11:00' ],
//   luis: [ '09:00', '11:00', '13:00', '15:00' ]
// }

////////////////////////
// function arr(user) {
//     for(let i=0;i<user.length;i++) {
//         for(let j=0;j<user.length;j++) {
//             if(user[i] < user[j]) {
//                 let temp = user[i]
//                 user[i] = user[j]
//                 user[j] = temp;
//             }

//         }
//     }
//     return user;
// }
// let arr1 = [4,2,10,1];
// let result = arr(arr1);
// console.log(result);
// output:- [1,2,4,10]

// function names(name){
//   let data = [];
//   for(let i=0;i<name.length;i++) {
//   for(let j=i;j<name.length;j++){
//     debugger;
// if(name[i].includes(name[j])) {
// data.push(name[i])
// }
//   }
//   }
// return data;
// }
// const input = ["eat","tea","tan","ate","nat","bat"];
// let user = names(input)
// console.log(user);
// output:- [ [ 'eat', 'tea', 'ate' ], [ 'tan', 'nat' ], [ 'bat' ] ]


// for loop 
// function users(value) {
//   let min = null;
//   let max = null;

//   for(let i=0;i<value.length;i++) {
//     debugger;
//     if(min < value[i]) {
//       min = value[i]
//     }
//     if (min >  max) {
//       debugger;
//       max = value[i+1];
//     }
//   }
// return min;
// }
// let user = [5,10,20,25];
// let names = users(user);
// console.log(names);
// [5,10,20,25]
//output:- [20]

// let find = "I love javascript programming";
// let count = 0;
// let string;
// let split = find.split(" ");
// for(let i=0;i<split.length;i++) {
//   debugger;
//   if(split[i].length > count) {
//       count = split[i].length;
//     string = split[i];
//   }
// }
// console.log(string);
// output:-programming;

// function main(pass) {
//   debugger;
// console.log(pass);
// }

// function result(callback , arr) {
//   debugger;
//   let arr1 = [];
// for(let i=0;i<arr.length;i++) {
//   if(!arr1.includes(arr[i])) {
//     arr1.push(arr[i])
//   }
// }
//  callback(arr1)
// }

// let num = [10,20,10,30];
// result(main , num);
//output:- [10,20,30]


// const users = [
//     {
//         Name:"Ankit",Age:18

//     },
//     {
//         Name:"Rahul" , Age:30
//     },
//     {
//         Name:"Arun",Age:20
//     }
// ]
// function main(results) {
//   debugger;
// console.log(results);
// }

// function result(callback , value) {
//   debugger;
// let filter = value.filter((users) => {
//   if(users.Age <= 18) {
//     callback(users);
// }
// })
// }
// result(main , users)
// output:- { Name: 'Ankit', Age: 18 }

// function outer() {
//   debugger;
// let count = 0;
// function inner() {
//    debugger;
//   count++;
//   console.log(count);
// }
// return inner;
// }

// let result = outer();
// result();
// result();
// result();

// count:-1
// count:-2
// count:-3

// function outer() {
//   let count = 0;
//   function inner() {
// count++;
// if(count === 3) {
// console.log(count)
// }}
//   return inner;
// }
// let result = outer();
// result();
// result();
// result();
// output:-3
// output:-
// 1
// 2
// 3

// function sum(add) {
//    debugger;
// console.log(add);
// }
// function calculate(a , b , callback) {
//   debugger;
// let sum = a+b;
// callback(sum);
// }
// calculate(10 , 20 , sum)
// output:- sum is: 30


// let sum = (add) => {
// console.log(add);
// }
// let calculate = (a, b, callback) => {
// let sum = a+b;
// callback(sum);
// }
// calculate(10 , 20 , sum)
// output:- sum is: 30

// const arr = [1, 2, 3, 4, 5];
//  let arr1 = []
//  let j = arr.length - 1;
//  for(let i=0;i<=j;i++) {
//  if(i === j){
//     arr1.push([arr[i]])
//  }
//  else {
//     arr1.push([arr[i] , arr[j]]);
//  }
//  j--
//  }
//  console.log(arr1);

// const table = [];
// const size = 3;

// for (let i = 0; i < size; i++) {
//   table[i] = []; // Initialize the sub-array
//   for (let j = 0; j < size; j++) {
//     table[i].push(i * j); // Add values
//   }
// }
// console.log(table)

// const arr = [10,20,30,40,50]
// const arr1 = [];
// for(let i=arr.length-1;i>=0;i--) {
//    arr1.push(arr[i])
// }
// console.log(arr1)

// output:- [50,40,30,20,10]

// const employees = [
//   { name: "Rahul", salary: 25000 },
//   { name: "Amit", salary: 40000 },
//   { name: "Vijay", salary: 35000 }
// ];

// let highsalary = employees.reduce((accum , current) => {
//    if(accum.salary >= current.salary) {
//       return current;
//    }
//    return accum;
// },[0])
// console.log(highsalary)
// Expected output:
// { name: "Amit", salary: 40000 }


// const arr = [1, 2, 3, 2, 4, 1, 5];
// const arr1= [];
// for(let i=0;i<arr.length;i++) {
//    if(!arr1.includes(arr[i])) {
//       arr1.push(arr[i])
//    }
// }
// console.log(arr1);
// Expected output:
// [1, 2, 3, 4, 5]


// const arr = [1, 2, 3, 2, 4, 1, 5];
// let arr1 = arr.filter((value , index) => {
//    if (arr[index] !== value)
//    {
//       debugger;
//       return value;
//    }
// }
//    ) 
  
// console.log(arr1);
// Expected output:
// [1, 2, 3, 4, 5]


// const arr = [10, 90 , 30, 80, 60];

// let max = 0;
// let min = -1;
// for(let i=0;i<arr.length;i++) {
//     if(arr[i] > max) {
//       debugger;
//       min = max;
//      max = arr[i]
//     }
//     else {
//       debugger;
//       max = arr[i]
//     }
// }
// console.log(max);
// Output: 60

// const arr = [1, 2, 3, 2, 4, 1, 5];
// let max = -Infinity;
// let secondmax = -Infinity;
// for(let i=0;i<arr.length;i++) {
//     if(arr[i] > max) {
//         secondmax = max;
//         max = arr[i]
//     }
//     else if(arr[i] > secondmax && arr[i] !== max) {
//         secondmax = arr[i]
//     }
// }
// console.log(secondmax);
// output:- 4

// const arr = [10, 20, 30, 40, 60];
// let num = 10;
// let final = 0;
// for(let i=0;i<arr.length;i++) {
//     for(let j=i+1;j<arr.length;j++) {
//         if(arr[j] - arr[i] === 10) {
//             debugger;
// num = num + 10;
// break;
//         }
//         else {
//             num = num + 10;
//           final = num;
//             break;
//         }
//     }
// }
// console.log(final);

// output-50

// const arr = [0, 1, 0, 3, 12];
// let firstvalue = [];
// let secondvalue = [];
// let finalvalue = [];

// for(let i=0;i<arr.length;i++) {
//   if(arr[i] === 0) {
//     firstvalue.push(arr[i])
//   }
//   else if(arr[i] !== 0) {
// secondvalue.push(arr[i])
//   }


// }
//  finalvalue.push(...secondvalue , ...firstvalue)
// console.log(finalvalue)

// Expected output:
// [1, 3, 12, 0, 0]

// const arr = [10, 5, 20, 8, 10];
// let smallest = 0;
// let maximum = 0;
// let diffrent = 0;

// for(let i=0;i<arr.length;i++) {
//   debugger;
//   if(arr[i] < smallest) {
// smallest = arr[i];
//   }
//   else if(arr[i] > smallest && smallest < arr[i-1]){
//     debugger;
//     maximum = arr[i];
//   }
// }
// diffrent =  maximum - smallest;
// console.log(diffrent);

// const arr = [10, 20, 5, 30, 15];
// let max = 0;

// for(let i=0;i<arr.length;i++) {
//   debugger;
//     if(arr[i] > max)
//  {
// max = arr[i];
//  }}
// console.log(max);

// output:- 30

// const arr = [40, 20, 5, 30, 15];
// let min = 0;

// for(let i=0;i<arr.length;i++) {
//   debugger;
//     if(min < arr[i])
//  {
// min = arr[i]
// }
// }
// console.log(min);
// Expected output: 5

// const arr = [1, 2, 3, 2, 4, 5, 1, 6];
// let count = 1;
// let arr1 = [];
// for(let i=0;i<=arr.length;i++) {
//   for(let j=i+1;j<arr.length;j++) {
//     debugger;
//     if(arr[i] === arr[j]) {
// arr1.push(arr[i])
// break;
//     }
//   }
// }
// let reverse = arr1.reverse();
// console.log(reverse);
// Expected output: [2, 1]


// const arr = [2, 4, 3, 5, 7, 8, 1];
// const target = 9;
// let arr1 = [];
// for(let i=0;i<arr.length;i++) {
//   let chunk = [];
//   for(let j=i+1;j<arr.length;j++) {
//     if(arr[i] + arr[j] === 9) {
// chunk.push(arr[i] , arr[j])
//     }
//   }
//   if(chunk.length !== 0) {
//   arr1.push(chunk)
//   }
// }
// console.log(arr1);

// Expected pairs:
// [2, 7]
// [4, 5]
// [8, 1]

// const arr = [100, 4, 200, 1, 3, 2];
// let temp;
// for(let i=0;i<arr.length;i++) {
//   for(let j=i+1;j<arr.length;j++) {
// if(arr[i] > arr[j]) {
//  temp = arr[i]
//  arr[i] = arr[j];
//  arr[j] = temp;
// }
//   }
// }
// console.log(arr);

// let count = [];
// let max = 1;

// for(let i=0;i<arr.length-1;i++) {
//   if(arr[i] === max) {
//     count.push(arr[i])
//     max++;
//   }
// }
// console.log(count.length)

// Expected output: 4
// Sequence: 1, 2, 3, 4


// Expected output: 6
// Subarray: [4, -1, 2, 1]


// const arr = [1, 2, 4, 6, 8];
// let missing = [];
// let num = 1;
// for(let i=0;i<arr.length;i++) {
// if(arr[i] !== num) {
//   missing.push(num)

// }
// num++;
// }
// console.log(missing)
// Expected output: [3, 5, 7]

// const arr = [1, 2, 3, 4, 5];
// const k = 2;
// let arr1 = [];
// let arr2 = [];
// for(let i=0;i<arr.length;i++) {
//   if(i < arr.length - 2) {
// arr1.push(arr[i])
//   }
//   else {
//     arr2.push(arr[i])
//   }
// }

// let reverse = [...arr2 , ...arr1];
// console.log(reverse);


// const array = [10, 30, 20, 50, 40, 50];
// let set = new Set(array)
// let arr = [...set];
// let temp;
// // console.log(arr)
// for(let i=0;i<arr.length;i++){
//   for(let j=i+1;j<arr.length;j++){
// if(arr[i] < arr[j]) {
// temp = arr[i]
// arr[i] = arr[j]
// arr[j] = temp;
// }
//   }
// }

// console.log(arr[2])
// output:-30

// const arr = [10, 30, 20, 50, 40, 50];
// let first = null;
// let second = null;
// let three = null;

// for(let i=0;i<arr.length;i++) {
//   if(arr[i] > first) {
//     debugger;
//     second = first;
//     first = arr[i]
//   }

    

// }
// console.log(second)
// console.log(first);

// outpuy:- [30]

// const a = [1, 2, 3, 4, 5];
// const b = [3, 4, 5, 6, 7];
// const arr = [];
// for(let i=0;i<a.length;i++) {
//   for(let j=0;j<b.length;j++) {
// if(a[i] === b[j]) {
//   arr.push(b[j]) 
// }
//   }
// }
// console.log(arr);
// Output: [3, 4, 5]

// const a = [1,2,3,4,5];
// const b = [3,4,5,6,7];
// const arr = [];
// for(let i=0;i<a.length;i++) {
//   if(b.includes(a[i])) {
// arr.push(a[i])
//   } 
// }
// console.log(arr);

// let arr = [4, 5, 1, 2, 1, 4, 5];
// let obj = {};
// let count = 0;
// for(let i=0;i<arr.length;i++)    {
//    if(!obj[arr[i]]) {
//     count = 1;
//      obj[arr[i]] = 1;
// } 
// else {
//     count = 1;
//     count = count + 1;
//   obj[arr[i]] = count++;
// }
// }
// Object.entries(obj).forEach(([key, value]) => {
//   if(value === 1) {
//     console.log(key)
//   }
// });

// output:-2

// const arr = [1, 2, 3, 4, 5, 6];
// const target = 7;
// let arr1 = [];
// let count = arr[0];
// for(let i=i+1;i<arr.length;i++) {
//   if(arr[i] === count) {

//   }
// }
// Output: [[1,6], [2,5], [3,4]]

// const arr = [10, 5, 12, 3, 55, 4, 11];
// let total = [];
// let arr2 = [];
//   debugger;
//   let num = 3;
//   let count = 0;
//  let arr1 = arr.sort((a,b) =>   a - b)
// for(let i=0;i<arr1.length;i++) {    
  
//   if(arr[i] === arr[i+1] - 1) {
// total.push(arr[i]);
//   }
//   else {
//    total.push(arr[i])
//    arr2.push(total)
//     total = [];
//   }
// }
// console.log(arr2);

// for(let i=0;i<arr2.length;i++) {
//     debugger;
// if(arr2[i].length > 0){
// count = arr2.length;
// }
// }
// console.log(count);

/////////////////3

// const arr = [2, 5, 3, 8, 1];
// let first = -Infinity;
// let second =   
// let arr1 = [];
// for(let i=0;i<arr.length;i++) {
//   if(arr[i] > first) {
//     second = first;
//     first = arr[i];
//   }
//   else if(arr[i] < second) {
//     second = arr[i];
//   }
  
// }
// console.log(first * second);

// output:- 40

// const arr = [2, 5, 3, 8, 1];
// let first = 0;
// let second = 0;
// for(let i=0;i<arr.length;i++) {
//   debugger;
//   if(arr[i] > arr[i+1]) {
//     second = first; 
// first = arr[i]
//   }

//   else if(arr[i]<arr[i+1] && first >= second ) {
//      debugger;
// second = arr[i]
//   }
// }
// console.log(first * second)

// output:- 40


// const arr = [1, 2, 3, 4, 5, 6];
// let odd = [];
// let even = [];

// for(let i=0;i<arr.length;i++) {
//   if(arr[i] % 2 === 0 ) {
//     even.push(arr[i])
//   }
//   else {
//     odd.push(arr[i])
//   }
// }
// console.log(even)
// console.log(odd)

// const arr = [3, 4, -1, 1];
// let missing;
// let count = 0;
// for(let i=0;i<arr.length;i++) {
//   if(arr[i] > arr[i+1]) {
// let temp = arr[i]
// arr[i] = arr[i + 1];
// arr[i+1] = temp;
// i = -1;
//   }
// }
// for(let i=0;i<arr.length;i++) {
//   debugger;
//   if (arr[i] === count) {
//     count++;
//   } else if (arr[i] > count) {
//     break; // Found the gap
//   }
// }

// console.log(arr)

// 2

// let star = '*';
// let num = 5;
// for(let i=1;i<=5;i++) {
//   debugger;
//   for(let j=1;j<=i;j++)
// {
//   debugger;
// console.log(`${star}\n`)
// }
// }

// for(let i=0;i<=5;i++) {
//   debugger;
//   let count = "";
//   for(let j=1;j<i;j++) {
//     debugger;
// count += j;
//   }
//   console.log(count);

// }

// ouput:-

// 1
// 12
// 123
// 1234




//     *
//    ***
//   *****
//  *******
// *********

// var x = 10;
// function demo() {
//   console.log(x);

//   var x = 20;

//   function x() {
//     console.log("Function X");
//   }

//   console.log(x);
// }

// demo();
// console.log(x);

  // const arr = [1, 5,6, 3,1, 2, 3];
  // let logical = false;
  // for(let i=0;i<arr.length;i++) {
  //   if(arr[i] === arr[arr.length - i]) {
  //     logical = true;
  //   }
  // }
  // console.log(logical)
  // output:- false

  // const arr = [1,2,3,4,5]
  // let arr1 = [];
  // let arr2 = [];

  // for(let i=0;i<arr.length;i++) {
  //   if(arr1[i].length <= 3) {
  //     arr1.push(arr[i])
  //   }
  //   else {
  //     arr2.push(arr[i])
  //   }
  // }
  // console.log(...arr2 , ...arr1)

    // // Output: [4, 5, 1, 2, 3]

//     const arr = [2, 2, 1, 2, 3, 2, 2];
//   let arr1 = [];
//     for(let i=0;i<arr.length;i++) {
// if(arr[i] === arr[i+1] && !arr1.includes(arr[i])) {
// arr1.push(arr[i])
// }
//     }
//     console.log(arr1);
// Output: 2

// let arr = [2, 2, 1, 2, 3, 2, 2];
// let arr1 = [];
// let count = 0;
// for(let i=0;i<arr.length;i++) {
// for(let j=1;j<arr.length;j++) {
//   if(arr[i] == arr[j]) {
//     debugger;
// count++;
//   }
//   if(count > arr.length/2 && !arr1.includes(arr[i])) {
//     arr1.push(arr[i])
//   }
// }
// }
// console.log(arr1);

// output:- 2

// let arr = [1, 2, 3, 4, 6, 8, 4, 5, 1];
// let count = 1;
// let maxCount = 1;
// for (let i = 1; i < arr.length; i++) {

//     if (arr[i] > arr[i - 1]) {
//         count++;
//     } else {
//         count = 1;
//     }

//     if (count > maxCount) {
//         maxCount = count;
//     }
// }

// console.log(maxCount); // 4

// Output: 4
// Sequence: [2, 3, 4, 5]

// let arr = [1, 2, 3, 4, 6, 8, 9];
// let target = 10;

// let seen = new Set();
// console.log("seen:::" , seen)
// let pairs = [];

// for (let i = 0; i < arr.length; i++) {
//     debugger;
//   let needed = target - arr[i]; 
// console.log("needed:::" , needed)
//   if (seen.has(needed)) {
//     pairs.push([needed, arr[i]]);
//   }
//   seen.add(arr[i]);
// }

// console.log(pairs); // Output: [, [2, 8], [1, 9] ]

// palindrome condtion check

// let str = "madam";
// let logic = true;
// let arr = str.split('');
// for(let i=0;i<arr.length;i++) {
//     if(arr[i] === arr.length - i - 1) {
//       logic = true;
//         // console.log('logic---',logic)
//     }
//     else {
//       logic = false;
//     }
// }
// console.log('arr----' , logic)
// ['m' , 'a' , 'd' , 'a' , 'm']
// output:- false;

// extra and time complexcity o(n);

// let str = "madam";
// let left = 0;
// let right = str.length - 1;
// let logical = true;

// while(left < right) {
//   if(str[left] !== str[right]) {
//     logical = false;
//     break;
//   }
// }
// left++;
// right--;
// console.log(logical);

// let arr = [2, 1, 5, 1, 3, 9];
// let k = 3;
// let max = -Infinity;
// for(let i=0;i<arr.length - k;i++) {
//     let arr1 = arr[i] + arr[i+1] + arr[i+2];
//     if(arr1 > max) {
// max = arr1;
//     }
// }
// console.log(max);

// output:- 9


// let arr = [2, 3, 4, 1, 5, 6];
// let k = 2;
// let min = [];
// let output = -Infinity;
// for(let i=0;i<arr.length-1;i++) {
//   let add = arr[i] + arr[i+1];
//   if(add > output) {
//     min.push(add);
//   }
// }
// let final = Math.min(...min);
// console.log(final);
// output:-5

// let arr = [2,3,4,1,5,6];
// let k = 2;
// let min = -Infinity;

// for(let i=0;i<=arr.length-1;i++) {
//   debugger;
//   let add = arr[i] + arr[i+1];
//   if(min < add) {
//     min = add;
//   }
// }
// console.log("min" , min)



// let str = "abdefabcdefghi";
// let main = str.split("");
// let arr = [];
// let num = 0;
// for(let i=0;i<main.length-1;i++) {
// if(!arr.includes(main[i])) {
//     arr.push(main[i])
// }
// else if(arr.length > num) {
// num = arr.length;
// arr = [];
// }
// else {
//     arr = [];
// }
// }
// console.log("arr" , num);


let arr = [2, 3, 4, 1, 5, 6];
let k = 2;
let minSum = [];
for(let i=0;i<arr.length;i++) {

}
// console.log("")
// output:-5