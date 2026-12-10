// Exercise 3: create welcome.txt with fs, then read it
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "welcome.txt");

// 1. create the file with one line
fs.writeFileSync(filePath, "Hello Node");
console.log("welcome.txt created");

// 2. read the file and print its content
fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error("Could not read the file:", err.message);
    return;
  }
  console.log(data);
});
