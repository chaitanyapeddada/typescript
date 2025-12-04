"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    _firstName = '';
    _lastName = '';
    set firstName(name) {
        if (name.trim() === '') {
            throw new Error('invalid Name');
        }
        this._firstName = name;
    }
    set lastName(name) {
        if (name.trim() === '') {
            throw new Error('invalid Name');
        }
        this._lastName = name;
    }
    get fullName() {
        return this._firstName + this._lastName;
    }
    static eid = 'USER1';
    static greet() {
        console.log('Hello');
    }
}
console.log(User.eid);
User.greet();
// set and get use to create classes
const max = new User();
max.firstName = 'Max ';
max.lastName = 'check';
console.log(max.fullName);
// inheritance
class Emoplyee extends User {
    jobTitle;
    constructor(jobTitle) {
        super();
        this.jobTitle = jobTitle;
        super.firstName = 'Max';
    }
    work() {
        //...
        console.log(this._firstName);
    }
}
const em = new Emoplyee('it');
em.work();
class UIElement {
    indetifier;
    constructor(indetifier) {
        this.indetifier = indetifier;
    }
    clone() {
    }
}
class SideDrawerElement extends UIElement {
}
//# sourceMappingURL=advanced.js.map