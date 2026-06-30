/*
Type Narrowing
type narrowing means reducing a variable's possible types to a more-specific type using conditions.
example:
function printId(id:number|string){
    if(typeof id==="string"){
        console.log(id.toUpperCase());  //string
    }else{
        console.log(id.toFixed(2)); //number
    }
}
*/

function printId(id:number|string){
    if(typeof id==="string"){
        console.log(id.toUpperCase());  //string
    }else{
        console.log(id.toFixed(2)); //number
    }
}

printId("devil");
printId(22);

//type narrowing using instance of

function check(value:Date|string){
    if(value instanceof Date){
        console.log("This is a string");
    }else{
        console.log("This is a string");
    }
}

//type intersection

type A={
    fname:string;
};
type B={
    age:number;
};