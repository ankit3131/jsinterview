const notifications = [
  { id: 1, message: "New user registered", read: false },
  { id: 2, message: "Payment received", read: false },
  { id: 3, message: "Server maintenance", read: true },
  { id: 4, message: "New order received", read: false }
];

    let filter = notifications.filter((key) => {
        if(key.id !== 3) {
    return key;
        }
    })
    let read = filter.map((key) => {
        if(key.id === 2) {
            return {
                ...key,
                read:true,
            }
        }
        return key;
    })
    console.log(read);

// output:- 
// [
//   { id: 1, message: 'New user registered', read: false },
//   { id: 2, message: 'Payment received', read: true },
//   { id: 4, message: 'New order received', read: false }
// ]

//     Requirements:
// 1. Mark notification id: 2 as read.
// 2. Remove notification id: 3.
// 3. Keep all other notifications unchanged.
// 4. Do not mutate the original array.