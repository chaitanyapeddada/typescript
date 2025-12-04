class User {

    protected _firstName : string = '';
    private _lastName: string = '';

    set firstName (name: string) {
        if(name.trim() === '') {
            throw new Error('invalid Name') 
        }

        this._firstName = name;
    }

    
    set lastName (name: string) {
        if(name.trim() === '') {
            throw new Error('invalid Name') 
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

const max =new User();
max.firstName = 'Max ';
max.lastName = 'check';


console.log(max.fullName);


// inheritance


class Emoplyee extends User {
    constructor(public jobTitle: string) {
        super();
        super.firstName = 'Max'
    }

    work() {
        //...
        console.log(this._firstName)
    }
}

const em = new Emoplyee('it');

em.work()



abstract class UIElement {
    constructor(public indetifier: string){}

    clone() {

    }
}

class SideDrawerElement extends UIElement {
    
}