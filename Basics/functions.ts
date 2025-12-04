// params type:  return type 
function add(a: number,b: number): number {
    return a+b;
}
// return nothing mention void
function log(message: string) : void{
    console.log(message);
}

//never end function
function logAndThrow(errorMesage: string) : void{
    console.log(errorMesage);
    throw new Error(errorMesage);
}

// function type () => void

// function performJob(cb: () => void) {
//     //...
//     cb();
// }

function performJob(cb: (msg: string) => void) {
    //...
    cb('job done!');
}


performJob(log)


// object and arrays

type User = {
    name: string;
    age:  number;
    greet: () => string;
}

let user: User = {
    name: 'test',
    age: 23,
    greet() {
        console.log('greet called')
        return 'thanks'
    }
}