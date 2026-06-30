"use strict";
/*
Interface extends (Inheritance)
    used when you explicitly want one interface to inherit another

Interface Merging
    when you declare the sane interface multiple times, TypeScript automatically combines them into one.

example:
    interface User{
    name:string;
    }
    interface User{
    age:number;
    }
    const u1


Generics with classes in TypeScript
*/
class Student {
    name;
    marks;
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }
    display() {
        console.log("Student Name:", this.name);
        console.log("Marks:", this.marks);
    }
}
let student1 = new Student("Kriti", 95);
student1.display();
let student2 = new Student("Aman", "A");
student2.display();
