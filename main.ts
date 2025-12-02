/**
 * @author Joshua Adeyemi
 * @version 1.0.0
 * @date 2025-12-01
 * @fileoverview This program calculates the total cost of a meal including tax and tip, and splits it among a number of people.
 */

// Step 1: Set constants
const TAX_RATE: number = 0.13;
const TIP_RATE: number = 0.15;

// Step 2: Set variables
const COST: number = 315.99;
const PEOPLE: number = 5;

// Step 3: Calculate tax and tip
const tax: number = COST * TAX_RATE;
const tip: number = COST * TIP_RATE;

// Step 4: Calculate total
const total: number = COST + tax + tip;

// Step 5: Split total among people
const costPerPerson: number = total / PEOPLE;

// Step 6: Output results
console.log("The subtotal was $" + COST);
console.log("The HST amount is: $" + tax);
console.log("The tip amount is: $" + tip);
console.log("The total cost is: $" + total);
console.log("Each person pays: $" + costPerPerson);

console.log("\nDone.");