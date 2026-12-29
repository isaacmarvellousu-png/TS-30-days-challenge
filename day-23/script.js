function greet(name = "friend") {
  return `Hello, ${name}!`;
}
console.log(greet("Ada"));

let price = Number(prompt('Enter Price Of Good'));
let percent = 10;
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
console.log(calculateDiscount(price, percent));

let age = Number(prompt('Enter Age'));
const isAdult = (age) => age >= 18;
console.log(isAdult(age));