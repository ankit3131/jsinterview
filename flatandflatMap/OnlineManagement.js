const orders = [
    {
        id: 101,
        status: "Delivered",
        amount: 2500,
        products: ["Mouse", "Keyboard"]
    },
    {
        id: 102,
        status: "Pending",
        amount: 5000,
        products: ["Mobile", "Charger"]
    },
    {
        id: 103,
        status: "Delivered",
        amount: 3000,
        products: ["Laptop", "Mouse"]
    },
    {
        id: 104,
        status: "Cancelled",
        amount: 1500,
        products: ["Headphones"]
    }
];

// flatMap
let product = orders.flatMap((key) => {
    return  key.products;
    
})

console.log("product" , product);

// filter use
    let delivered = orders.filter((key) => {
        return key.status === "Delivered"
    })

    console.log("delivered" , delivered);

// total amount
let totalAmount = orders.reduce((accum , key) => {
return accum + key.amount;
},0)

console.log("totalAmount" , totalAmount);

// whether check Mobile
let products = product.includes("Mobile")
console.log(products);

// Requirements
// 1. Create one array containing all product names from every order.
// 2. Find orders whose status is "Delivered".
// 3. Calculate the total amount of all orders.
// 4. Check whether any order contains a product named "Mobile".