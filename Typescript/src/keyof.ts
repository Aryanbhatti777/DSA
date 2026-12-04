// interface User{
//     readonly _id: string,
//     name: string,
//     email: string, 
//     hashPassword: string,
// }

// type keys = keyof User;

// It creates union of literal types of all the keys of User interface. So keys will be "id" | "name" | "email" | "hashPassword"

// let key: keys

// key = 'email' // this is valid because email is a key of User interface

let user = {
    _id: "1",
    name: "Alice",
    email: "jlksdf",
    hashPassword: "sdfsd",
}

type User = typeof user;

