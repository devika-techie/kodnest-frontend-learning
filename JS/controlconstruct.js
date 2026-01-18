// if statement a student eligible for voting if age >= 18.
let age = 20;
if (age >= 18) {
   console.log("You are eligible for the vote.");
}
// if-else statement - write a program to check if a number is a postive or negative
let number = 10;
if (number >= 0) {
    console.log(number,"is positive");
} else {
    console.log(number," is a negative number");
}
// if-else-ladder postive, negative or zero

var numbers = 0;
if (numbers > 0) {
    console.log(number,"is positive");
} else if (numbers < 0) {
    console.log(numbers," is a negative number");
} else {
    console.log(numbers," is zero");
}

// nested if

let mark =85;
if (numbers >= 40) { 
    if (mark >= 80) {
        console.log("distinction");
    } else {
        console.log("pass");
    } 
} else {
    console.log("Fail");
}

// swich case

let grade = 'Z';
switch(grade) {
    case 'A' : console.log("Excellent");
    break;
    case 'B' : console.log("Good");
    break;
    case 'C' : console.log("Average");
    break;
    case 'D' : console.log("Poor");
    break;
    default: console.log("Invalid grade");    
}

//swich other model

let month = 100;
switch(month) {
    case 12:
    case 1:
    case 2:    
        document.getElementById("Winter");
        break;
    case 3:
    case 4:
    case 5:
    case 6:
        document.getElementById("Summer");
        break;
    case 7:
    case 8: 
        document.getElementById("Monsoon");
        break;
    case 9:
    case 10:
    case 11:    
        document.getElementById("Spring");
        break;  
    deafault:
        document.getElementById("Invalid Season");
        break;  
}
