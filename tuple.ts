/*
Tuples-A tuple is a special type of array where:
fixed number of elements
*/
export{};
let person3:[string,number,boolean]=["Devil",12,true];
console.log(person3[0]);
console.log(person3[1]);
console.log(person3[2]);

/*
Destructuring Tuples-> Extracting values from a tuple into separate variable
Ex:
    let person:[string]
*/
let [name,age,is_active]=person3;
console.log(name);
console.log(age);
console.log(is_active);

let employee:[string,number,boolean]=["Devil",26,true];
console.log(employee[0]);
console.log(employee[1]);
console.log(employee[2]);

let [name2,emp_id,is_active2]=employee;
console.log(name2);
console.log(emp_id);
console.log(is_active2);

/*
Enum:
An enum is a collection of related values that are given meaningful names instead of using
raw numbers or string
*/

enum direction{
    up,
    down,
    left,
    right
};
let move:direction=direction.up;
console.log(move);

let move1:direction=direction.left;
console.log(move1);