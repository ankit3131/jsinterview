const products = [
  { id: 101, name: "Laptop", price: 50000 },
  { id: 102, name: "Mouse", price: 500 },
  { id: 101, name: "Laptop", price: 50000 },
  { id: 103, name: "Keyboard", price: 1500 },
  { id: 102, name: "Mouse", price: 500 },
  { id: 104, name: "Monitor", price: 12000 }
];
const seenIds = new Set();
let arr = products.filter((key) => {  
if(seenIds.has(key.id)) {
return false
}

seenIds.add(key.id);
return true;
})

console.log('products' , arr);

// Requirements
// 1. Remove duplicate products using their id.
// 2. Keep only the first occurrence of each product.
// 3. Return a new array containing unique products.
// 4. Do not modify the original API response.