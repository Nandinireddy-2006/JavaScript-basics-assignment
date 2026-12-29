//section 1: variables
//question 1: about me
let fullName = "Nandini Shambannagari";
let age = 20;
let hasLaptop = true;
console.log("Name is: "+fullName);
console.log("Age is: "+age);
console.log("Has laptop: "+hasLaptop);

//question 2: change a value
let score=10;
score=20;
console.log(score);

//question 3: fix the errors
let city="Delhi";  //Delhi is a text value,so we must write it inside quotation marks
let isHosteller=true;  //javascript uses lowercase true and false for boolean values.TRUE is not a valid boolean keyword 
let fstName="Ravi";  //variable name cannot start with a number,so we use fstName instead 
console.log(city);
console.log(isHosteller);
console.log(fstName);

//question 4: swap the names
let firstName = "Arjun";
let lastName = "Reddy";
let temp = firstName;  // a temporary variable stores the first value,then the values are swapped
firstName = lastName;
lastName = temp;  
console.log("First name is: "+firstName);
console.log("Last name is: "+lastName);

//question 5: multiple choice
//A.option-3:let totalMarks=50;
// Explanation: let is used to declare
//a variable whose value can be changed later.

//B.option-2:true
// Explanation: true is a Boolean value.
// Boolean values represent true or false.

//C.option-2:String
// Explanation: String is used to represent
// text values enclosed in quotes.

//section 2: Type Conversion
//question 6:guess the output
console.log("5" + 2);  //output: 52
console.log("5" - 2);  //output: 3
console.log("4" * "2");  //output: 8
console.log(5 + 5 + "1");  //output: 101
//Explanation: when "+" is used with a string,javascript joins the values together,this is called string concatenation
//when "-","*" is used with a string it converts string into number and perfors the respective operation 

//question 7:convert the type
let a = "25";
let b = 100; 
let c = 1;   
a=Number(a);
b=String(b);
c=Boolean(c);
console.log(a,typeof(a));
console.log(b,typeof(b));
console.log(c,typeof(c));

//question 8:total marks
let maths="40";
let science="35";
let total=Number(maths)+Number(science);
console.log(total);
