//section 1: variables
//question 1
let fullName = "Nandini Shambannagari";
let age = 20;
let currentSemester = 6;
let hasLaptop = true;
let attendancePercentage = 85.5;
console.log("Name is: "+fullName);
console.log("Age is: "+age);
console.log("Current semester is: "+currentSemester);
console.log("Has laptop: "+hasLaptop);
console.log("Attendance percentage is: "+attendancePercentage);

//question 2
let city = "Delhi"; //javascript was removed from the beginning and Delhi was written inside codes 
let graduationYear = "2027"; 
let isHosteller = true;  //TRUE was changed to true
let cgpa = 8.5;
let student = {     //object property values were written inside quotes and separated by commmas
    course: "BSc",
    collegeName: "Govt College"
};
console.log("City is: "+city);
console.log("Graduation year is: "+graduationYear);
console.log("Is hosteller: "+isHosteller);
console.log("CGPA is: "+cgpa);
console.log("Student details are: "+ JSON.stringify(student));

//question 3
let firstName = "Arjun";
let lastName = "Reddy";
let temp = firstName;  // a temporary variable stores the first value,then the values are swapped
firstName = lastName;
lastName = temp;  
console.log("First name is: "+firstName);
console.log("Last name is: "+lastName);

//question 4
//let 123name = "Ravi"; //Invalid:variable name cannot start with a number
//let $amount =2000; //Valid:variable name can start with a dollar sign
//let var ="keyword"; //Invalid:variable name cannot be a reserved keyword
//let is-Eligible = true; //Invalid:variable name cannot contain hyphens
//let homeTown ="Chennai"; //Valid:variable name can contain letters and underscores

//question 5
//A. let 1name = "Ravi";
//B. let full-name = "Ravi";
//C. let fullName = "Ravi";
//D. let var = "Ravi";
//Answer: C.let fullName = "Ravi";
//Reason:A variable name cannot start with a number, contain a hyphen, or use a reserved keyword.

//question 6
//let city = Hyderabad;
//Answer-B: variable name must be enclosed in quotes if it is a string value. 
// The correct syntax is: let city = "Hyderabad";

//question 7:Boolean Declaration
//Answer-C:let isHosteller=true;
//Reason: Boolean values are true and false,they are written without quotes

//question 8: Object Declaration
//Answer-B: let student={course:"BSc",college:"Govt"};
//Reason:an object stores avlues in key-value pairs,String values must be written inside quotes

//question 9: What will this code do?
//let firstName = "Arjun";
//let lastName = "Reddy";
//Answer-C: Stores two string values
//Reason: the variables store the names Arjun and Reddy as strings

//question 10: Identify the invalid variable name
//A.$amount
//B.homeTown
//C.is-Eligible
//D._score
//Answer-C:is-Eligible
//Reason: A variable name cannot contain a hyphen.

//question 11: Identify the Data type
//let graduationYear = "2027";
//Answer: String
//Reason: 2027 is written inside double quotes,so it is a string and not a number.


//section 2: Type Conversion
//question 1
console.log("20" + 5 + 3); //ouput: 2053 //
console.log(4 + "6" + 2);  //output: 462
console.log("8" + 2 + "2"); //output: 822
console.log("7" + 2 + 3); //output: 723
//Explanation of the output:
//"20" + 5 + 3 → "205" + 3 → "2053"
//4 + "6" + 2 → "46" + 2 → "462"
//"8" + 2 + "2" → "82" + "2" → "822"
//"7" + 2 + 3 → "72" + 3 → "723"
//Reason: when + is used with a string, Javascript joins the values as text,this is called string concatenation.

//question 2:Implicit vs Explicit Type Conversion
//Part A: Create your own examples
//example 1:
let value1="10"+5;
console.log(value1); //output: 105
//example 2:
let value2="10"-5;
console.log(value2); //output: 5
//example 3:
let value3="10"*5;
console.log(value3); //output: 50
//Explanation of the output:
//Implicit conversion happens autmatically.
//+ joins a string and a number as text
//- and * converts numeric strings into numbers when possible

//Part B: Explicit Conversion
let value = Number("25");
console.log(value); //output: 25
let text = String(25);
console.log(text); //output: "25"
let result = Boolean(1);
console.log(result); //output: true
//Explanation of the output:
//Number("25") converts the string "25" into the number 25
///String(25) converts the number 25 into the string "25"
//Boolean(1) converts 1 into true

//question 3: Mix data types
let a = "5";
let b = 2;
let c = true;
console.log(a + b + c); //output: 52true
console.log(Number(a) + b + c); //output: 8
console.log(a - c); //output: 4
console.log(a - (b + c)); //output: 2
//Explanation of the output:
//true becomes 1 during numeric conversion
//"5" becomes 5 during numeric conversion
//+ with strings joins text
//- performs numeric subtraction

