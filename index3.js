let fname = "Merry";
console.log(fname);
let num = 30;
console.log(num);
let isPass = true;
console.log(isPass);
let big_num1 = 1234567890n;
console.log(big_num1);
let not_ass = undefined;
console.log(not_ass);
let value1 = 10;
value1 = "hello";
value1 = false;
console.log(value1);
let pname = "merry";
if (typeof pname === "string") {
    console.log(pname.toUpperCase());
}
function throwError(message) {
    throw new Error(message);
}
// function infiniteLoop():never{
//     while(true){
//         console.log("Running");
//     }
// }
// throwError("This is the message");
// infiniteLoop();
//array
let array1 = [10, 20, 30, 40, 50, 60];
console.log(array1);
let fruits = ["apple", "mango", "banana"];
console.log(fruits.length);
console.log(fruits[2]);
//creating objects
let student1 = {
    name: "Devil",
    marks: 100,
    branch: "CSE",
    isPass: true
};
console.log(student1);
let employee = {
    name: "devil",
    emp_id: 562,
    branch: "CSE",
    isSenior: true
};
console.log(employee);
/*
type annotations in type script-> Type annotations in typeScript are used
to explicitly specify the type of a variable, function parameter.


type inference in ts
Automatic type detection from assigned values.
let name="Alice";

*/
let mix_array = [10, "hello", 30, "jack", 50];
console.log(mix_array);
let num2 = 20;
console.log(num2);
function add(a, b) {
    return a + b;
}
console.log(add(20, 30));
export {};
