//string number boolean  
let name = "John Doe";
let age = 30;
let surname = "Smith";
const PI = 3.14;
console.log("Name:", name);
console.log("Age:", age);
console.log("PI:", PI);



let a = 5;
let b = 10;
let c = a + b;
console.log("name + surname:", name + "" + surname);
console.log(c);

/**
== เท่ากับ
!= ไม่เท่ากับ
> มากกว่า
< น้อยกว่า
>= มากกว่าหรือเท่ากับ
<= น้อยกว่าหรือเท่ากับ
 */
let num1=10
let num2 = 20
let total = num1 + num2

// if condition
if(num1 < num2){
    console.log("num1 is less than num2")
}else if (num1 > num2){
    console.log("num1 is greater than num2")
}else{
    console.log("num1 is equal to num2")
}

let scor = 85
if (scor >= 90) {
    console.log("Grade: A");
}else if (scor >= 80) {
    console.log("Grade: B");
}else if (scor >= 70) {
    console.log("Grade: C");
}else if (scor >= 60) {
    console.log("Grade: D");
}else{
    console.log("Grade: F");
}