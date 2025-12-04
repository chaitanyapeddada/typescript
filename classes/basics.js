"use strict";
// class User {
//     name : string;
//     age: number;
Object.defineProperty(exports, "__esModule", { value: true });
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
    name;
    age;
    hobbies = [];
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log(`MyName ${this.name} and My age ${this.age}`);
    }
}
const max = new User('MAx', 20);
const fre = new User('fre', 20);
max.greet();
console.log(max, fre);
fre.greet();
//# sourceMappingURL=basics.js.map