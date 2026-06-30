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
function identity<T>(value:T):T{
    return value;
}
console.log(identity(10));
console.log(identity("hello"));

//using multiple parameters
function pair<T,U>(a:T,b:U):void{
    console.log(a,b);
}

pair<number,string>(3,'hello');