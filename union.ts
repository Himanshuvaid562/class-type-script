/*
object type
let person:{name:String; age:number}={

}
*/
/*
write a 
*/

let grade:number|string;
grade=10;
grade="A++";
console.log(grade);

function check_status():number|boolean{
    return Math.random()>.05?1:false;
}
let result=check_status();
console.log(result);