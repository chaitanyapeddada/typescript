function generateError(msg?: string){
    throw new Error(msg);
}

generateError();

type UserO = {
    name: string;
    age: number;
    role?: 'admin' | 'guest'
};


// ??  - check null or undefined 
//  input = '' or input = null 
//  input ?? false = it check input null or undefined if not it will print input 
// input || false = it check input null or undefined if not it will print input 


let input = '';

const didProvideInput = input || false;