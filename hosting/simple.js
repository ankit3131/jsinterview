// 1
// greet();

// var greet = function() {
//     console.log("Hello Ankit");
// };

// output:- typeerror , var is hosited but undeifined will be output error typeerror;

// greet()

// let greet = function() {
//     console.log("Hello Ankit")
// }

// output:- Reffrence error , greet is hosited but temparel dead zone(tdz). 

// 2
// console.log(a);

// var a = 10;

// function test() {
//     console.log(a);
//     var a = 20;
// }

// test();

// console.log(a);

// output:- undefined , var is hosited will undefined ,
// inside function undefined , var is hosited will undefined
// 10 because outside assaign value var golobal scope

// 3
var x = 100;

function demo() {
    console.log(x);

    let x = 200;

    console.log(x);
}

demo();

// output:- refrenceEerror , local scope  inside function assaign on let x  outside not golbal esxcute
// 200 , will be output inside function variable let and local will be work 