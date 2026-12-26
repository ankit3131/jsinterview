const user = {
  id: 1,
  name: "Ankit",
  profile: {
    email: "ankit@gmail.com",
    address: {
      city: "Noida",
      pincode: 201301
    }
  },
  preferences: {
    theme: "light",
    notifications: true
  }
};

const updatedUser = { ...user ,
    name:"Ankit Kumar",
    profile:{
        ...user.profile,
        address:{
            ...user.address,
            city:'Bareilly',
            pincode:243001
        }
    },
    preferences: {
theme:'dark',
notifications:'false'
    }
 };
console.log(updatedUser);

// Requirements:
// 1. Change name to "Ankit Kumar".
// 2. Change city to "Bareilly".
// 3. Change pincode to 243001.
// 4. Change theme to "dark".
// 5. Change notifications to false.
// 6. Keep the original user object unchanged