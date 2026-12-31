// const arr = [1, 2, 3];
// let result = arr.flatMap((num) => {
//     return [num , num*2];
// })
// console.log(result);
// [1, 2, 2, 4, 3, 6]

const arr = [1, 2, 3,[4,5]];
let result = arr.flatMap((num) => {
    return [num , num*2];
})
console.log(result);