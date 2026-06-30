/*
type script
Type script(TS) is a superset of java script

key features:
    Static typing
    Type Inference
    Interfaces
    classes & oops
    Generics
    modules
    compile time error

//Any example:
Type:any
    It essentially tells the compiler to skip type checking

//Unknown example:
Type:unknown
    The unknown type is a type-safe counterpart of any.
    unknown must be type-checked before use
    you can't access properties on an unknown 
*/
export{}
let fname:string="Merry";
console.log(fname);
let num:number=30;
console.log(num);
let isPass:boolean=true;
console.log(isPass);
let big_num1:bigint=1234567890n;
console.log(big_num1);
let not_ass:undefined=undefined;
console.log(not_ass);

let value1:any=10;
value1="hello";
value1=false;
console.log(value1);
let pname:unknown="merry";
if(typeof pname==="string"){
    console.log(pname.toUpperCase());
}

function throwError(message:string):never{
    throw new Error(message);
}
//never example:
// function infiniteLoop():never{
//     while(true){
//         console.log("Running");
//     }
// }

// throwError("This is the message");
// infiniteLoop();

//array
let array1:Number[]=[10,20,30,40,50,60];
console.log(array1);
let fruits:string[]=["apple","mango","banana"];
console.log(fruits.length);
console.log(fruits[2]);

//creating objects
let student1:{name:string,marks:number,branch:string,isPass:boolean}={
    name:"Devil",
    marks:100,
    branch:"CSE",
    isPass:true
};
console.log(student1);

let employee:{name:string,emp_id:number,branch:string,isSenior:boolean}={
    name:"devil",
    emp_id:562,
    branch:"CSE",
    isSenior:true
}
console.log(employee);

/*
type annotations in type script-> Type annotations in typeScript are used
to explicitly specify the type of a variable, function parameter.


type inference in ts
Automatic type detection from assigned values.
let name="Alice";

*/

let mix_array=[10,"hello",30,"jack",50];
console.log(mix_array);
let num2=20;
console.log(num2);

function add(a:number,b:number):number{
    return a+b;
}

console.log(add(20,30));