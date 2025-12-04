// let hobbies = ['sports', 'cooking'];
// // typescript excepting arrayof strings
// // let hobbies: string[]
// hobbies.push(10);

// let users: (string | number)[];

// //users varabile arraya of value store as string or number

// users = [1,'max'];
// users = [1,3];
// users=['max', 'anna'];

//same as (string | number)[]
// let users: Array<string | number>;

// possible result

// let possibleResult : [number, number]; //[1,-1]

// possibleResult = [1,-1];

// possibleResult = [1,2,3]

// let user: {
//   name: string;
//   age: number | string;
//   hobbies: string[];
//   role: {
//     description: string;
//     id: number;
//   }
// } = {
//   name: "max",
//   age: 2,
//   hobbies : ['fdfd'],
//   role: {
//     description: 'test',
//     id:2
//   }
// };


// let val: {} = 'is value';

// val = null;

// val = undefined

// val = false

// val = 0

// key types string number and symbols
const someObj = {
    'name': 'max'
}

// for flexible object type will use record type

let val: Record<string, string | number>;

