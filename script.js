


// ---------- 1. Personalized Greeting ----------
/*
var name = prompt("Enter your name:");
var age = Number(prompt("Enter your age:"));
var currentYear = 2026;
var birthYear = currentYear - age;
console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);
*/


// ---------- 2. Currency Converter ----------
/*
var egp = Number(prompt("Enter amount in EGP:"));
var usd = Math.round(egp / 47.22 * 100) / 100;
var eur = Math.round(egp / 54.35 * 100) / 100;
var gbp = Math.round(egp / 61.95 * 100) / 100;
console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
*/


// ---------- 3. Even or Odd Checker ----------
/*
var num = Number(prompt("Enter a number:"));
if (num % 2 === 0) {
  console.log(num + " is an even number");
} else {
  console.log(num + " is an odd number");
}
*/


// ---------- 4. Time of Day Greeting ----------
/*
var hour = 14;
if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
  console.log("Good evening!");
}
*/


// ---------- 5. Average Score Calculator ----------
/*
var score1 = Number(prompt("Enter score 1: (0-100)"));
var score2 = Number(prompt("Enter score 2: (0-100)"));
var score3 = Number(prompt("Enter score 3: (0-100)"));
var average = Math.round((score1 + score2 + score3) / 3 * 100) / 100;
var status;
if (average >= 50) {
  status = "Pass";
} else {
  status = "Fail";
}
console.log("Average: " + average + ", Status: " + status);
*/


// ---------- 6. Simple Calculator ----------
/*
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");
var result;
switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    result = num1 / num2;
    break;
  default:
    result = "Invalid operator";
}
console.log(num1 + " " + operator + " " + num2 + " = " + result);
*/


// ---------- 7. Multiplication Table ----------
/*
var num = Number(prompt("Enter a number:"));
for (var i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + num * i);
}
*/


// ---------- 8. Even Numbers Printer ----------

/*var evens = "";
for (var i = 2; i <= 10; i += 2) {
  evens += i;
}
console.log(evens);
*/

// ---------- 9. Factorial Calculator ----------

/*var factorial = 1;
for (var i = 1; i <= 5; i++) {
  factorial *= i;
}
console.log(factorial); 
*/



// ---------- 10. Smallest Integer Finder ----------
/*
var n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n); 
*/


// ---------- 11. Value Swapper ----------
/*
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
*/


// ---------- 12. Movie Access Checker ----------
/*
var age = Number(prompt("Enter your age:"));
var hasTicket = prompt("Do you have a ticket? (yes/no)") === "yes";
var access = age >= 18 || hasTicket;
console.log("Access granted: " + access);
*/


// ---------- 13. Largest Number Finder ----------
/*
var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));
var largest;
if (a >= b) {
  if (a >= c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b >= c) {
    largest = b;
  } else {
    largest = c;
  }
}
console.log("Largest number is: " + largest);
*/


// ---------- 14. Salary Calculator ----------
/*
var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));
var regular, overtime;
if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + (regular + overtime));
*/


// ---------- 15. BMI Calculator ----------
/*
var weight = Number(prompt("Enter weight (kg):"));
var height = Number(prompt("Enter height (m):"));

var bmi = Math.round(weight / (height * height) * 100) / 100;

var category;
if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi + " - " + category);
*/


// ---------- 16. Shopping Cart Total ----------
/*
var amount = Number(prompt("Enter purchase amount:"));
var tax = amount * 0.1;
var discount = 0;
if (amount > 100) {
  discount = amount * 0.05;
}
var finalPrice = amount + tax - discount;
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
*/


// ---------- 17. ATM Simulator ----------
/*
var currentBalance = Number(prompt("Enter current balance:"));
var operation = prompt("Choose operation: 1 (Balance), 2 (Withdraw), 3 (Deposit)");
switch (operation) {
  case "1":
    console.log("Your balance is: $" + currentBalance);
    break;
  case "2":
    var amount = Number(prompt("Enter amount to withdraw:"));
    if (amount > currentBalance) {
      console.log("Insufficient balance");
    } else {
      currentBalance -= amount;
      console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
    }
    break;
  case "3":
    var amount = Number(prompt("Enter amount to deposit:"));
    currentBalance += amount;
    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}
*/


// ---------- 18. FizzBuzz ----------
/*
for (var i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
*/


// ---------- 19. Star Pattern Printer ----------
/*
var rows = Number(prompt("Enter number of rows:"));
for (var i = 1; i <= rows; i++) {
  var line = "";
  for (var j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}
*/


// ---------- 20. Sum of Digits ----------
/*
var num = prompt("Enter a number:");
var sum = 0;

for (var i = 0; i < num.length; i++) {
  sum += Number(num[i]);
}

console.log("Sum of digits: " + sum);
*/
