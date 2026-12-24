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
