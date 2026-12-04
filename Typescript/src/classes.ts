
interface User {
    email: string,
    name? : string,
    getName() : string | undefined
}


class UserClass implements User{

    email: string
    name?: string
    private role: "Admin" | "User"
    readonly phone: string;

    getName(): string | undefined {
        return this.name;
    }

    constructor(email: string, name: string, role: "Admin" | "User", phone: string) {
        this.name = name;
        this.email = email
        this.role = role;
        this.phone = phone;
    }
}

const user = new UserClass("alice@example.com", "Alice", 'Admin', "123");
const userName = user.getName();
console.log(userName);
