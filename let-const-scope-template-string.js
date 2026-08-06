/*
  Problem 2: Receipt Generator (Template Strings)
  Build a receipt generator using template strings — take item name,
  price, qty as input, output formatted multiline receipt.

  Example: Input ("Pen", 20, 3) -> Output "Pen x3 = 60 Taka"
*/

function receiptGenerator(name, price, qty) {
    // const total = price * qty;
    // console.log(name, price, qty);
    return `${name} x ${qty} = ${price} Taka`;
}
console.log(receiptGenerator("pen", 20, 3)); 
console.log(receiptGenerator("Sharpner", 30, 2)); 












