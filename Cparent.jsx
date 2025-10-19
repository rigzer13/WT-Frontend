import validator from "validator"
const email="yo@gmail.com";
const wrongEmail="yo@gmail";

console.log(validator.isEmail(email));
console.log(validator.isEmail(wrongEmail));

console.log(validator.isURL("https://google.com"));
console.log(validator.isURL("google"));

console.log(validator.isAlpha("hello"));
console.log(validator.isAlpha("hello123"));
