let P = 1000; // Principal
let R = 5;    // Rate
let T = 2;    // Time

let simpleInterest = (P * R * T) / 100;
console.log("Simple Interest:", simpleInterest);

let amount = P * Math.pow((1 + R / 100), T);
let compoundInterest = amount - P;
console.log("Compound Interest:", compoundInterest);