


interface User {
    readonly _id: string,
    name: string,
    email: string, 
    hashPassword: string,
}

interface UserRequestBody{
    readonly _id: string, 
    email: string,
    name: string,
}

// here repitition is happening

// These are DTOs for User interface. They are used to transfer data between different layers of the application. They are simple objects that contain only the data that needs to be transferred. They do not contain any business logic or methods.

type UserReqBody = Pick<User, "email" | "name" | "_id">;

// here Pick helps to select only required properties.

type UserResponse = Omit<User, "hashPassword">;

// this helps to omit / remove the properties which are not required.

// omit doesnot give error if the property is not present in the interface. It just ignores it.

type updateUser = Partial<User>;

// Partial makes all the properties of the interface optional.

type readOnlyUser = Readonly<User>;

// Readonly makes all the properties of the interface readonly. So they cannot be modified.

type requiredUser = Required<User>;

// Required makes all the properties of the interface required. So they cannot be undefined or null.

const userCache: Record<string, User> = {
    "user_1": {
        _id: "1",
        name: "Alice",
        email: "alice@example.com",
        hashPassword: "hashed_password_1"
    },
    // "user_2": true;
};

// Record is a utility type that helps to create an object with specified keys and values. In this case, the keys are of type string and the values are of type User.

type userName = string | null | undefined;

type DefiniteUsername = NonNullable<userName>;