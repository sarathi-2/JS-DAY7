// 1. API Task - User Names Uppercase

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => {

    // Convert usernames to uppercase
    const upperUsers = users.map((user) => {
      return user.username.toUpperCase();
    });

    console.log(upperUsers);
  })
  .catch((error) => {
    console.log("Error:", error);
  });


// 2. API Task - Expensive Products

fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((products) => {

    // Filter price greater than 100
    const expensiveProducts = products.filter((product) => {
      return product.price > 100;
    });

    console.log(expensiveProducts);
  })
  .catch((error) => {
    console.log("Error:", error);
  });



// 3. Date Concept Task - Digital Clock

const currentDate = new Date();

const hours = currentDate.getHours();
const minutes = currentDate.getMinutes();
const seconds = currentDate.getSeconds();

console.log(hours + " : " + minutes + " : " + seconds);


// 4. String Concept Task - Username Checker

let userName = "   Naveen Kumar   ";

// Remove spaces
let trimmedName = userName.trim();

// Convert to uppercase
let upperName = trimmedName.toUpperCase();

// Check includes KUMAR
let checkName = upperName.includes("KUMAR");

console.log("Final Name:", upperName);
console.log("Includes KUMAR:", checkName);


// 5. Array Concept Task - Student Rank System
const marks = [450, 300, 700, 200, 900];

// Sort high to low
const sortedMarks = marks.sort((a, b) => b - a);

// Top 3 marks
const topThree = sortedMarks.slice(0, 3);

console.log("Sorted Marks:", sortedMarks);
console.log("Top 3 Marks:", topThree);