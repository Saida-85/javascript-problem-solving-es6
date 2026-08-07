// ~~~~~~~~~~~~~~~~~~
//  Module_19  //
// ~~~~~~~~~~~~~~~~~~

/*
  Problem 1: User Lookup by ID
  findUserById(users, id) — find and return the single user object
  whose id matches. If no user matches,returns "User not found".

  Input:
    users = [
      { id: 1, name: "Rafi" },
      { id: 2, name: "Karim" },
    ]
    id = 2

  Output:
    { id: 2, name: "Karim" }
*/
let findUserById = (users, id) => {
    let expectedUser = users.find(user => {
        // console.log(user, 'user');
        return user.id === id
    })
    if (!expectedUser) return "User not found"
    return expectedUser;
}

let users = [
    { id: 1, name: "Kasfi" },
    { id: 2, name: "Louise" },
    { id: 3, name: "Elena" },

];

// console.log(findUserById(users, 5));




/*
  Problem 2: Shopping Cart Total (reduce)
  getCartTotal(cart) — sum price * qty across every item in the cart
  using reduce().

  Input:
    cart = [
      { name: "Pen", price: 20, qty: 3 },
      { name: "Notebook", price: 50, qty: 2 },
    ]

  Output:
    160   (20*3 + 50*2)
*/
let getCartTotal = (cart) => {
    let total = cart.reduce((accumulator, ele) => {
        console.log(accumulator, ele);
        return accumulator + (ele.price * ele.qty)
    }, 0)
      return total;
}
let cart = [
    { name: 'Pen', price: 20, qty: 3 },
    { name: 'Notebook', price: 50, qty: 2 },
    { name: "Speaker", price: 500, qty: 2},
    { name: "Perfume", price: 2500, qty: 1},
];

// total = 20 * 3 + 50 * 2 = 160
console.log(getCartTotal(cart));







