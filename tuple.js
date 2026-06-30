let person3 = ["Devil", 12, true];
console.log(person3[0]);
console.log(person3[1]);
console.log(person3[2]);
/*
Destructuring Tuples-> Extracting values from a tuple into separate variable
Ex:
    let person:[string]
*/
let [name, age, is_active] = person3;
console.log(name);
console.log(age);
console.log(is_active);
let employee = ["Devil", 26, true];
console.log(employee[0]);
console.log(employee[1]);
console.log(employee[2]);
let [name2, emp_id, is_active2] = employee;
console.log(name2);
console.log(emp_id);
console.log(is_active2);
/*
Enum:
An enum is a collection of related values that are given meaningful names instead of using
raw numbers or string
*/
var direction;
(function (direction) {
    direction[direction["up"] = 0] = "up";
    direction[direction["down"] = 1] = "down";
    direction[direction["left"] = 2] = "left";
    direction[direction["right"] = 3] = "right";
})(direction || (direction = {}));
;
let move = direction.up;
console.log(move);
let move1 = direction.left;
console.log(move1);
export {};
