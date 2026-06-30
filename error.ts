/*
Example:
TypeScript COmpiler(tsc)
Detects type error

npx tsc --noEmit
*/

/*
1. Unit testing
This means testing individual functions or components of your code seprately to make
sure each one works correctly in its own.

2. Integration testing
THis checks wheather different parts of the application work correctly together 

3. Tools:Jest and Mocha
Jest->very popular 



key Jest functions:
test()->defines a test

example
function add(a:number,b:number){
return a+b;
}

test("adds two numbers",()=>{
    expect(add(2,3)).toBe(5);
})
*/

function add(a:number,b:number){
    return a+b;
}

test("adds two numbers",()=>{
    expect(add(2,3)).toBe(5);
});