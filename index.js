import { greeting, kgToLb, safeDivide, calculateBMI } from "./utils.js";

// Call the functions
greeting("Jair", "Martinez");

console.log(`70 kg in pounds is: ${kgToLb(70)} lbs`);

console.log(`Safe division (10 / 2): ${safeDivide(10, 2)}`);
console.log(`Safe division (10 / 0): ${safeDivide(10, 0)}`);
console.log(`Safe division (10 / -5): ${safeDivide(10, -5)}`);

console.log(calculateBMI("Jair", "Martinez", 70, 1.75));
