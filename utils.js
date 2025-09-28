// First Function: Greeting
export function greeting(firstName, lastName) {
  console.log(`Hello ${firstName} ${lastName}, how are you doing today?`);
}

// Second Function: Convert kg to lb
export function kgToLb(kg) {
  const pounds = kg * 2.20462;
  return pounds.toFixed(2); // keeping 2 decimals
}

// Third Function: Division with error handling
export function safeDivide(a, b) {
  if (b === 0) {
    return "Error: Division by zero is not allowed.";
  }
  if (a < 0 || b < 0) {
    return "Error: Negative numbers are not allowed.";
  }
  return (a / b).toFixed(2);
}

// Fourth Function: BMI calculator
export function calculateBMI(firstName, lastName, weightKg, heightM) {
  if (heightM <= 0 || weightKg <= 0) {
    return "Error: Invalid input for BMI calculation.";
  }
  const bmi = weightKg / (heightM * heightM);
  return `Hello ${firstName} ${lastName}, your BMI is ${bmi.toFixed(2)}.`;
}
