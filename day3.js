//javascript conditional statements assignment
//Section 1: programming questions
//qustion 1
let value1=25
let value2=50
let value3=75
if (value1 > value2 && value1 > value3) {
    console.log("value1 is the greatest");
} else if (value2 > value1 && value2 > value3) {
    console.log("value2 is the greatest");
} else {
    console.log("value3 is the greatest");
}

//question 2
let year=2024
if (year % 4 === 0 && year % 100 !== 0 || year % 400 === 0) {
    console.log("It is a leap year");
} else {
    console.log("It is not a leap year");
}

//question 3
let number=5
if (number%2 === 0) {
    console.log("The number is even");
} else {
    console.log("The number is odd");
}

//question 4 
let ch="@";
if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
    console.log(ch + " is an alphabet");
} else if (ch >= '0' && ch <= '9') {
    console.log(ch + " is a digit");
} else {
    console.log(ch + " is a special character");
}


//question 5
let angle1=60;
let angle2=50;
let angle3=60;
//A triangle is valid if the sum of its angles is equal to 180 degrees and each angle is greater than 0 degrees.
if (angle1 + angle2 + angle3 === 180) {
    console.log("Valid triangle");
} else {
    console.log("Not a valid triangle");
}
