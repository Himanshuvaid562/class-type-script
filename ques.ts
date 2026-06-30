// interface Vehicle{
//     Vehicle_ID:number,
//     Model:string,
//     Price:number,
//     type:string,
// };

// let Vehicles: Vehicle[]=[];

// function addItem<T>(arr: T[],item: T):void{
//     arr.push(item);
//     console.log("Vehicle added successfully");
// }

// function displayItem<T>(arr: T[]):void{
//     arr.forEach(item => console.log(item));
// }

// addItem(Vehicles,{id: 1, model:"koeinsegg Jesko"})



interface Cart{
    items:string,
    details:string,
};

let Carts: Cart[]=[];

function addItem2<T>(arr2: T[],item: T):void{
    arr2.push(item);
    console.log("Item added successfully");
}

function combine<T>(arr: T[]):void{
    arr.forEach(item => console.log(item));
}

addItem2(Carts,{items: "maggie",details:"123"})

combine(Carts);