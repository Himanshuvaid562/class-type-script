"use strict";
// interface Vehicle{
//     Vehicle_ID:number,
//     Model:string,
//     Price:number,
//     type:string,
// };
;
let Carts = [];
function addItem2(arr2, item) {
    arr2.push(item);
    console.log("Item added successfully");
}
function combine(arr) {
    arr.forEach(item => console.log(item));
}
addItem2(Carts, { items: "maggie", details: "123" });
combine(Carts);
