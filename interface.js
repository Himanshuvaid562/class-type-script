"use strict";
/*
Interfaces in typescript
Interface defines the structure(shape)of an object
interface User{
    name(string)
    age(number)

    Create an object named user1 using this interface
}
*/
;
let u1 = {
    name: "Devil",
    age: 25,
};
let u2 = {
    name: "John",
    age: 45,
};
console.log(u1.name);
console.log(u2.name);
;
function greetStudent(s1) {
    console.log(`Welcome ${s1.name}!,Your Grade is ${s1.grade}`);
}
let new_student = {
    name: "Merry",
    grade: 100,
};
greetStudent(new_student);
;
function greetEmployee(e1) {
    console.log(`${e1.emp_id} ${e1.name} salary: ${e1.salary} department: ${e1.department}`);
}
let new_employee = {
    emp_id: 23,
    name: "Jordan",
    salary: 1000000000,
    department: "CSE",
};
greetEmployee(new_employee);
;
function checkProduct(p1) {
    console.log(`${p1.name} ${p1.price} ${p1.inStock}`);
}
let new_product = {
    name: "Ipad",
    price: 10000,
    inStock: true,
};
checkProduct(new_product);
