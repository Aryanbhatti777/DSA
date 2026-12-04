
// let user = {
//     _id: "1",
//     name: "Alice",
//     email: "jlksdf",
//     hashPassword: "sdfsd",
// } as const;

// user.role = "manager"; // this will cause an error because user is a const and we cannot change its properties.

const users = [
    {
        _id: "1",
        name: "Alice",
        email: "jlksdf",
        hashPassword: "sdfsd",
    },
    {
        _id: "2",
        name: "Bob",
        email: "bob@example.com",
        hashPassword: "anotherpassword",
    }
] as const;

// users[0].name = "Charlie"; // this will cause an error because users is a const and we cannot change its properties. But we can read the values;


// as const is used to tell typescript that this variable is a constant and we cannot change its properties. It also tells typescript to infer the type of the variable as a literal type instead of a general type.



// enums

enum Role{
    Admin = "admin",
    Manager = 'manager',
    Employee = "employee"
}

let user = {
    _id: "1",
    name: "Alice",
    email: "jlksdf",
    hashPassword: "sdfsd",
    role: Role.Employee
}

// we can use property of enum as a type for the role property of user object.