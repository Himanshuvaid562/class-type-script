"use strict";
/*
Generics
generic function is a function that works with any data type using a
type parameter (like T),while still keeping type safety. Examle:
function functioName<T>(param: T):T{
    return param;
}

T="any type"
*/
//Generics
function identity(value) {
    return value;
}
console.log(identity(10));
console.log(identity("hello"));
//using multiple parameters
function pair(a, b) {
    console.log(a, b);
}
pair(3, 'hello');
