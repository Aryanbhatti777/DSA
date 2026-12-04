// union
type Passcode = string | number;


// when we use this we cant use their methods on them because the type can be anything. We have to handle this to use.


function logPasscode(passcode: Passcode): void{

    // console.log(passcode.toUpperCase());

    if (typeof passcode === "string") {
        console.log(passcode.toUpperCase());
        
    }else console.log(passcode)
    
}

logPasscode('hello');

// Union of literal types


// we can define types with the literal values which can be stored in the variable;

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE"

let method: HttpMethod;

method = 'GET'
method = "POST"
method = "PUT"
method = 'DELETE'

// we cannot define the value which is not as a literal value in the type used for this variable.

// method = "PATCH"

type User = {
    readonly _id: string, 
    name: string, 
    email: string, 
    age: number
}

type FetchedData = {
    status: 200,
    user: User
} | {
    status: 401,
    error: string
}

function getUserData(): FetchedData{
    return {
        status: 401,
        error: "Hello"
        
    }
}

console.log(getUserData());
