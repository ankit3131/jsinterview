const cart = [
  {
    id: 101,
    name: "Laptop",
    price: 50000,
    quantity: 1
  },
  {
    id: 102,
    name: "Mouse",
    price: 500,
    quantity: 2
  },
  {
    id: 103,
    name: "Keyboard",
    price: 1500,
    quantity: 1
  }
];

// long code
// let remove = cart.filter(key  => {
//   if(key.name !== "Keyboard") {
// return key 
// }
// })

// short code
let remove = cart.filter(key => key.name !== "Keyboard")
let final = remove.map((key) => {
  if(key.name === "Laptop")
  return {
...key ,
quantity:key.quantity + 1
  }
  else if(key.name === "Mouse") {
    return {
      ...key ,
price:key.price + 100
    }

  }
  return key;
})

let amount = final.reduce((value , key) => {
// value = 
return value + key.price * key.quantity;
},0)
console.log(final)
console.log("final cart amount:" , amount);

// Requirements:
// 1. Increase Laptop quantity from 1 to 2.
// 2. Change Mouse price from 500 to 600.
// 3. Remove Keyboard from the cart.
// 4. Calculate the final cart amount using reduce().
// 5. Keep the original cart unchanged.