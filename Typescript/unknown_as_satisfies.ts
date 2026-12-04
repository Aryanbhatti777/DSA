
let data: unknown = JSON.parse('{"status": "ok"}');

// unknown is a same like any type but it is safer than any because it forces you to do some type checking before using it.

// here data.status if we check we will get error because data is of type unknown and we cannot access properties on unknown type without type checking.

if(typeof data === "object" && data !== null && "status" in data) {
    console.log(data.status); // now we can access status property because we have checked that data is an object and has a status property and this is also called type narrowing.
}

// as keyword

let data2 = data as { status: string }; // we are telling typescript that data is of type { status: string } and now we can access status property without any error.

// we use as only when we are sure about the type of the variable and we want to tell typescript that this variable is of a certain type.

// satisfies operator

interface User {
    readonly _id: string,
    name: string,
    role: "admin" | "user"
}

const user = {
    _id: "1",
    name: "John Doe",
    role: "user"
} satisfies User;