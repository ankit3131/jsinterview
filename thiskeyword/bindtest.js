async function showProductDetails() {
const data = await fetch("https://dummyjson.com/products")
const response = await data.json();
console.log("response---", response.products.id);

// response.forEach((value) => {
//     return (
//         console.log(value)
//     )
// })
}
showProductDetails()