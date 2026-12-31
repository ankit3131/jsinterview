// flat() is a flat to simple array.
// notes:- flat not call back function required

// example

// let arr = [1,[1,2,3]];
// let result = arr.flat()
// console.log(result);

// output:- [1,2,3,4];

//  nested flat map
// let arr = [1,[1,2,3,[4,5]]];
// let result = arr.flat(2);
// console.log(result);

// output:- [ 1, 1, 2, 3, 4, 5 ]

//  infinty map
let arr = [1,[1,2,[3,4,[5]]]]
let result = arr.flat(Infinity);
console.log(result);

// output:- [ 1, 1, 2, 3, 4, 5 ]


