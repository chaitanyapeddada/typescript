
// enum Role {
//     Admin,
//     Edit,
//     guest
// }

// // set number of choice 

// let userRole: Role = 0;


let useRole : 'admin' | 'edit' | 'guest' = 'admin';

//...

useRole = 'edit'


//union type
let possibileResult : [1 | -1, 1 | -1] =  [1,-1]

// custom types and aliases
type Role = 'admin' | 'edit' | 'guest';

type user={
    name: string;
    age: number;
    role: Role;
    permission: string[];
}

let useRole1: Role = 'admin'

function access(role: Role) {

}