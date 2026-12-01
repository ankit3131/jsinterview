const user = {
name : "Ankit",
}
let child = Object.create(user);
console.log(child.name)

console.log(child === user)
console.log(Object.getPrototypeOf(child) === user)