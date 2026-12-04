// interfaces are used to define the shape of an object.

// interface User {
//     readonly _id: string,
//     name: string,
//     email: string, 
//     hashPassword: string,
// }

// interface User {
//     age: number
// }

// // now these both interface are merged

// interface Admin extends User {
//     role: "admin", 
//     permissions: string[]
// }

// let user: User = {
//   _id: "1",
//   name: "Alice",
//   email: "jlksdf",
//   hashPassword: "sdfsd",
//   age: 40,
// };

// let admin: Admin = {
//     _id: "2",
//     name: "Bob",
//     email: "bob@example.com",
//     hashPassword: "anotherhash",
//     age: 35,
//     role: "admin",
//     permissions: ["read", "write", "delete"] 
// }

// Types

type User = {
    readonly _id: string,
    name: string,
    email: string, 
    hashPassword: string,
}

type Admin = User & {
    role: "admin",
    permissions: string[],
    name: number // this will cause an error because name is already defined as string in User type
}

// That's why we use interfaces instead of types because interfaces can be merged and extended, while types cannot.