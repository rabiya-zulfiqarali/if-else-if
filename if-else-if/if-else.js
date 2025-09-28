Begginer-Level


Practice Q1 Positive/Negative

 let num = prompt("Enter a number:");
num = Number(num);   // convert input to number

if (num > 0) {
    console.log("The number is positive");
} else if (num < 0) {
    console.log("The number is negative");
} else {
    console.log("The number is zero");
}
Practice Q2 Even/Odd


let num= prompt("Enter a number:");
num =Number(num);

if(num % 2 ===0 ){
    console.log("Number is Even:",num);
}else{
    console.log("Numer is Odd:",num);
}

Practice Q3 Eligible for vote

let age =prompt("Enter your age:");
age=Number(age);
if(age<18){
    console.log("you are not eligible for vote",age);
}else if(age>18){
    console.log("you are eligible for vote",age);
}



Practice Q4 word equal
let word = prompt("Enter a word:");

if (word === "hello") {
    console.log("The word is 'hello'");
} else {
    console.log("The word is not 'hello'");
}

Practice Q5 Divisible by 5

 let num=prompt("Enter a Number:");
  if( num %5 === 0){
    console.log(num,"num is multiple of 5");
  }
  else{
    console.log(num,"num is not multiple of 5");
  }

Practice Q 6 greater than 100


let num= prompt( "Enter a number:");
if(num>100){
    console.log("number is greter than: ",num);
}else{
    console.log("number is less than 100:",num);

}


Practice Q7 Male/Female


let gender = prompt("Enter your gender (Male or Female):");

if (gender === "Male") {
    console.log("Male");
} else if (gender === "Female") {
    console.log("Female");
} else {
    console.log("Invalid input");
}



Practice Q8 between 1 and 10.

let num = prompt("Enter a number:");
num = Number(num);  

if (num >= 1 && num <= 10) {
    console.log("The number is between 1 and 10",num);
} else {
    console.log("The number is not between 1 and 10");
}

Practice Q9 vowel or consonant

let ch = prompt("Enter a single character:");

if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u" ||
    ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U") {
    console.log("It is a vowel");
} else {
    console.log("It is a constant");
}

Practice Q10 2num equal/not

let num1 = prompt("Enter first number:");
let num2 = prompt("Enter second number:");

if (num1 === num2) {
    console.log("The numbers are equal");
} else {
    console.log("The numbers are not equal");
}





Intermediate-Level

Practice Q 11 print the largest

let num1=prompt("Enter the num 1:");
let num2=prompt("Enter the num 2:");

num1=Number(num1);
num2=Number(num2);

if(num1>num2){
    console.log("The largest num is:", num1);

} else if (num2 > num1) {
    console.log("The largest number is: ", num2);
} else {
    console.log("Both numbers are equal");
}


Practice Q12 (three numbers) and print the largest

let num1 = prompt("Enter the num 1:");
let num2 = prompt("Enter the num 2:");
let num3 = prompt("Enter the num 3:");

num1 = Number(num1);
num2 = Number(num2);
num3 = Number(num3);

if (num1 >= num2 && num1 >= num3) {
    console.log("the largest number is:", num1);
} else if (num2 >= num1 && num2 >= num3) {
    console.log("the largest number is:", num2);
} else {
    console.log("the largest number is:", num3);
}

Practice Q13 leap year.


Practice Q14 multiple of 3 and 7

let num = prompt("Enter a number:");
num = Number(num);

if (num % 3 === 0 && num % 7 === 0) {
    console.log(num, " is a multiple of both 3 and 7");
} else {
    console.log(num," is not a multiple of both 3 and 7");
}

Practice Q15 passed (marks ≥ 40) or failed.

let marks = prompt("Enter your marks:");
marks = Number(marks);

if (marks >= 40) {
    console.log("You passed");
} else {
    console.log("You failed");
}

Practice Q16 within 50–100

let num = prompt("Enter a number:");
num = Number(num);
if (num >= 50 && num <= 100) {
    console.log("the number is between 50-100");
} else {
    console.log("the number is not between 50-100");
}

Practice Q17 hour in 0–23

let hour = prompt("Enter the hour (0-23):");
hour = Number(hour);

if (hour < 12) {
    console.log("Good Morning");
} else {
    console.log("Good Evening");
}



Practice Q18 (string)greater than 5

let text = prompt("Enter a string:");

if (text.length > 5) {
    console.log("The string length is greater than 5");
} else {
    console.log("The string length is not greater than 5");
}

Practice Q19 3 Condition


let age = prompt("Enter your age:");
age = Number(age);

if (age >= 0 && age <= 12) {
    console.log("You are a Child");
} else if (age >= 13 && age <= 19) {
    console.log("You are a Teenager");
} else if (age >= 20) {
    console.log("You are an Adult");
} else {
    console.log("Invalid age");
}


Practice Q20 positive/negative/zero

let num=prompt("Enter a number:");
num=Number(num);

if(num<0){
    console.log("the number is negative:");
}else if(num>0){
    console.log("the number is positive:");
}else if(num===0){
    console.log("its equal to zero:");
}else{
    console.log("Invalid");
}

