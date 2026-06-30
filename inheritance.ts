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

class Student<T>{
    name:string;
    marks:T;

    constructor(name: string,marks: T){
        this.name=name;
        this.marks=marks;
    }
    display():void{
        console.log("Student Name:",this.name);
        console.log("Marks:",this.marks);
    }
}

let student1=new Student<number>("Kriti",95);
student1.display();

let student2=new Student<string>("Aman","A");
student2.display();

/*
TypeScript allows you to define strict data structure using:
Interfaces
Type aliases


API Typing
API Typing means defining the structure(types) of data that comes
from or goes to an API
API Typing=Defining types for request+response data to make API
communication safe, predictable,and error-free

Integration of TypeScript
used with Angular(default),React,Vue

Requires tsconfig.json setup
Enable IntelliSense 

TypeScript Code(ts) --> Type Checking(tsc) --> Transpilation(TS -> JS) --> JavaScript(.js)
 --> Execution(Browser/Node.js)

*/