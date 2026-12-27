// JavaScript loops & Iteration asssignment
//section 1: programming questions
//question 1:fizzbuzz
for(let i=1;i<=50;i++){
    if(i%3===0 && i%5===0){
        console.log("FizzBuzz");                                                                                         
    }
    else if(i%3===0){
        console.log("Fizz");
    }
    else if(i%5===0){
        console.log("Buzz");
    }
    else{
        console.log(i);
    }
}

//question 2:Greatest common divisor(GCD)
let num1=31;
let num2=54;
let gcd=0;
for(let i=1;i<=num1 && i<=num2;i++){
    if(num1%i===0  && num2%i===0){
        gcd=i;
    }
}
console.log("The GCD of " + num1 + " and " + num2 + " is " + gcd);

//quetion 3:sum of multiples
let sum=0;
for(let i=1;i<50;i++){
    if(i%3===0 || i%5===0){
        sum+=i;
    }
}
console.log("The sum of all multiples of 3 and 5 below 50 is..."+sum);

//question 4:pattern printing(nested loops)
//pattern 1

//section 2:Practice and conceptual tasks
//task 1: print "hello world" 10 times
for(let n=1;n<=10;n++){
    console.log("Hello World");
}

//task 2:
for(let x=10;x<=50;x++){
    if(x%10===0){
        console.log(x);
    }
}

//task 3:
for(let i=0;i<5;i++){
  const name="Sindhura";
  console.log(i);
}
console.log(i);
// JavaScript loops & Iteration asssignment
//section 1: programming questions
//question 1:fizzbuzz
for(let i=1;i<=50;i++){
    if(i%3===0 && i%5===0){
         console.log("FizzBuzz");                                                                                         
     }
     else if(i%3===0){
         console.log("Fizz");
     }
     else if(i%5===0){
         console.log("Buzz");
     }
    else{
   console.log(i);
   }
 }

//question 2:Greatest common divisor(GCD)
let num1=31;
let num2=54;
let gcd=0;
for(let i=1;i<=num1 && i<=num2;i++){
        if(num1%i===0  && num2%i===0){
        gcd=i;
    }
}
console.log("The GCD of " + num1 + " and " + num2 + " is " + gcd);

//quetion 3:sum of multiples
let sum=0;
for(let i=1;i<50;i++){
    if(i%3===0 || i%5===0){
        sum+=i;
    }
}
console.log("The sum of all multiples of 3 and 5 below 50 is..."+sum);

//question 4:pattern printing(nested loops)
//pattern 1
for(let i1=5;i1>=1;i1--){
    let row=" ";
    for(let j1=1;j1<=i1;j1++){
        row+=" * ";   
    }
    console.log(row);
}

//Pattern 2:floyd's triangle
let num=1;
for(let i2=1;i2<=5;i2++){
    let row="";
    for(let j2=1;j2<=i2;j2++){
        row+=num+" ";
        num++;
    }
    console.log(row);
}

//Pattern 3:
let n1=1
for(let i3=5;i3>=1;i3--){
    let row="";
    for(let j3=1;j3<=i3;j3++){
        row+=n1+" ";
        n1++;
    }
    console.log(row);
}

//Pattern 3:
for(let i4=1;i4<=5;i4++){
    let row="";
    for(let j4=1;j4<=5-i4;j4++){
        row+="1";
    }
    for(let j4=1;j4<=2*i4-1;j4++){
        row+="*";
    }
    for(let j4=1;j4<=5-i4;j4++){
        row+="1";
    }
    console.log(row);
}

//Pattern 5:
for(let i5=1;i5<=5;i5++){
    let row="";
    for(let j5=1;j5<=5-i5;j5++){
        row+=" ";
    }
    for(let j5=1;j5<=2*i5-1;j5++){
        row+="*";
    }
    console.log(row);
}

//question 5: advanced loop conditions
for(let m=1;m<=1000;m++){
    let result="";
    if(m%2===0){
        result+="Foo";
    }
    if(m%3===0){
        result+="Fizz";
    }
    if(m%5===0){
        result+="Buzz";
    }
    if(m%7===0){
        result+="Bar";
    }
    if(result===""){
        console.log(m);
    }
    else{
        console.log(result);
    }
}

//section 2:Practice and conceptual tasks
//task 1: print "hello world" 10 times
for(let n=1;n<=10;n++){
    console.log("Hello World");
}

//task 2:
for(let x=10;x<=50;x++){
    if(x%10===0){
        console.log(x);
    }
}

//task 3:
for(let i=0;i<5;i++){
  const name="Sindhura";
  console.log(i);
}
console.log(i);
