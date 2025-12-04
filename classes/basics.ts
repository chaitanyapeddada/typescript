// class User {
//     name : string;
//     age: number;

//     constructor(public n: string, public a: number) {
//         this.name = n;
//         this.age =a;
//     }
// }

// class User {

//     constructor(public n: string, public a: number) {
       
//     }
// }

// const max = new User('MAx', 20);
// const fre = new User('fre', 20);

// console.log(max, fre);

class User {
    readonly hobbies: string[] = []
    constructor(public name: string, private age: number) {
       
    }
    greet() {
        console.log(`MyName ${this.name} and My age ${this.age}`)
    }
}

const max = new User('MAx', 20);
const fre = new User('fre', 20);

max.greet();

console.log(max, fre);

fre.greet();