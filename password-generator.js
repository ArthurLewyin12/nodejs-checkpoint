// Exercise 4: generate random passwords with the generate-password package
const generator = require("generate-password");

function generatePassword(length = 12) {
  return generator.generate({
    length,
    numbers: true,
    symbols: true,
    uppercase: true,
    strict: true, // at least one character of each type
  });
}

console.log("Your password:", generatePassword());
console.log("A longer one:", generatePassword(20));
