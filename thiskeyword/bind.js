//  This is method new function and can excute later.

const user = {
    names:"Ankit",
    salary:5000
}

function newFunction() {
    console.log("user---" , this.names)
}

let names = newFunction.bind(user);
names();