const greet = require("./app");

const result = greet("Sai");
const expected = "Hello, Sai! Welcome to DevOps.";

if (result === expected) {
    console.log("TEST PASSED!");
} else {
    console.log("TEST FAILED!");
    process.exit(1);
}