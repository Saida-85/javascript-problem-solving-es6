/*
  Problem 1: Flexible Total Calculator
  calculateTotal(...prices) using rest params, sums any number of
  prices.

  Example: calculateTotal(0, 100, 200, 300) -> 600
  Example: calculateTotal(10, 100, 200) -> 270   (10 = discount%)
*/

// Simple rule: discount is ALWAYS the first argument.
// Rest parameter   "...prices"
function calculateTotal(discount, ...prices) {
    if (!discount) {
        discount = 5;  // default parameter set when discount (null/ 0)
    }
    console.log(discount, prices);
    // let total = 0;
    // for (let i = 0; i < prices.length; i++) {
    //     total += prices[i];
    //     discountAmount = (total * discount) / 100;
    //     payAmount = total - discountAmount;
    // }
    // return `Total prices: ${total} Discount: ${discount}% Total amount with discount Total: ${payAmount}`;
    let total = prices.reduce(
        (accumolator, currentValue) => accumolator + currentValue,
        0,
    );
    let discountAmount = (total * discount) / 100;
    console.log(discountAmount);
    let totalAfterDiscountApply = total - discountAmount;

    console.log(total);
    return totalAfterDiscountApply;
}
// console.log(calculateTotal(null, 100, 200, 50, 300));



/*
  Problem 2: Merge & Deduplicate Arrays
  Merge two arrays and remove duplicates using spread + Set.

  Example: [1,2,3] + [2,3,4] -> [1,2,3,4]
*/


let arr1 = [10, 20, 30, 40, 50];
let arr2 = [50, 60, 20, 90];

let margedArray = [...arr1, ...arr2];
console.log(margedArray);

let newArr = [...new Set(margedArray)];
console.log(newArr);

// Traditional Way
// let newArray = [];
// for(let i = 0; i < margedArray.length; i++){
//     if(!newArray.includes(margedArray[i])){
//         newArray.push(margedArray[i]);
//     }
// }
// console.log(newArray);


