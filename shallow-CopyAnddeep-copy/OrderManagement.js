const orders = [
  { id: 1, product: "Laptop", price: 50000, quantity: 2, discount: 10 },
  { id: 2, product: "Mouse", price: 1000, quantity: 3, discount: 5 },
  { id: 3, product: "Keyboard", price: 2000, quantity: 1, discount: 0 },
  { id: 4, product: "Monitor", price: 15000, quantity: 2, discount: 15 }
];

////////////// step:-1

// let product = orders.map((key) => {
//     return {
//         ...key,
//         totalprice:key.price*key.quantity
//     }
//     // return key;
// })

// console.log(product)

// let discount = product.map((key) => {
//     let discounts = key.discount/100 * key.totalprice
//     return {
//         ...key , 
//         discount:discounts
//     }
// })
// let totalAmount = discount.map((key) => {
//     let totalAmount = key.totalprice - key.discount
// return {
//     ...key ,
//     totalAmount
// }
// })


// let grandTotal = totalAmount.reduce((accum , key) => {
//     accum = accum + key.totalAmount
// return accum;
// },0)

// console.log("totalAmount" , grandTotal);


///////////////////// step:-2 

let price = orders.map((key) => {
    let totalPrice = key.price * key.quantity;
    let discountAmount = key.discount / 100 * totalPrice
    let amount = totalPrice - discountAmount;

    return {
        id:key.id,
        product:key.product,
        totalPrice,
        discountAmount,
        amount
    }
})
let grandTotal = price.reduce((accum , key) => {
accum = accum + key.amount;
return accum
},0)
console.log("price" , price)
console.log("price" , grandTotal)


// output:-


// price [
//   {
//     id: 1,
//     product: 'Laptop',
//     totalPrice: 100000,
//     discountAmount: 10000,
//     amount: 90000
//   },
//   {
//     id: 2,
//     product: 'Mouse',
//     totalPrice: 3000,
//     discountAmount: 150,
//     amount: 2850
//   },
//   {
//     id: 3,
//     product: 'Keyboard',
//     totalPrice: 2000,
//     discountAmount: 0,
//     amount: 2000
//   },
//   {
//     id: 4,
//     product: 'Monitor',
//     totalPrice: 30000,
//     discountAmount: 4500,
//     amount: 25500
//   }
// ]
// price 120350
// Your tasks
// 1. Calculate the total price for each product (price × quantity).
// 2. Calculate the discount amount for each order.
// 3. Calculate the final amount after discount.
// 4. Calculate the grand total of all orders using reduce().
// 5. Do not modify the original orders array.