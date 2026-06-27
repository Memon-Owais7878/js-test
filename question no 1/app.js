
var userInput = prompt("enter user data")

// convert to uppercase
var upperCase = userInput.toUpperCase();
// console.log(upperCase)

// total counts
var count = userInput.length;
// console.log(count)

// replace all spaces to underscour
var underscour = userInput.replaceAll(" ","_");
// console.log(underscour)

document.write(
    `
     <h1>User Data Is : ${userInput}</h1>
     <h1>Convert It To Uppercase : ${upperCase}</h1>
     <h1>Total Counts : ${count}</h1>
     <h1>Replace All Space To Underscour : ${underscour}</h1>
    `
)