/*
Interfaces in typescript
Interface defines the structure(shape)of an object
interface User{
    name(string)
    age(number)

    Create an object named user1 using this interface 
}
*/

interface user{
    name:string,
    age:number,
};
let u1:user={
    name:"Devil",
    age:25,
};

let u2:user={
    name:"John",
    age:45,
};

console.log(u1.name);
console.log(u2.name);

interface student{
    name:string,
    grade:number,
};

function greetStudent(s1:student):void{
    console.log(`Welcome ${s1.name}!,Your Grade is ${s1.grade}`);
}

let new_student:student={
    name:"Merry",
    grade:100,
};
greetStudent(new_student);

interface employee_details{
    emp_id:number,
    name:string,
    salary:number,
    department:string,
};


function greetEmployee(e1:employee_details):void{
    console.log(`${e1.emp_id} ${e1.name} salary: ${e1.salary} department: ${e1.department}`);
}
let new_employee:employee_details={
    emp_id:23,
    name:"Jordan",
    salary:1000000000,
    department:"CSE",
};

greetEmployee(new_employee);

interface Product{
    name:string,
    price:number,
    inStock:boolean,
};

function checkProduct(p1:Product):void{
    console.log(`${p1.name} ${p1.price} ${p1.inStock}`)
}

let new_product:Product={
    name:"Ipad",
    price:10000,
    inStock:true,
};

checkProduct(new_product);

/*
Create an interface Student with name and marks,
then create an array of students and 
print the name of those whose marks are greater than 80
*/