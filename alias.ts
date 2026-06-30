// type name=string;
// let username:name="Devil";

// type ispass=boolean;
// let isclear:ispass=true;
// console.log(isclear);

// type student1={
//     name:string,
//     marks:number
// };

// let s1:student1={
//     name:"jack",
//     marks:100,
// };

// //union type
// type id=string|number;
// let uid:id;
// uid="1aa1";
// uid=234;
// console.log(uid);

type add=(a:number,b:number)=>number;
let operation:add=(a,b)=>{
    return a+b;
}
console.log(operation(20,30));

type mul=(a:number,b:number)=>number;
let operation2:mul=(a,b)=>{
    return a*b;
}

console.log(operation2(12,12));

// type array
type num=number[];
let array1:num=[1,2,3,4,5];
console.log(array1);

type A={
    fname:string,
}

type B={
    age:number,
};

type person=A & B;

let user:person={
    fname:"jack",
    age:20,
};
console.log(user);