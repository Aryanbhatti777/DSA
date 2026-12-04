interface User{
    readonly _id: string,
    name: string,
    role: "admin" | "user"
}


function getUserData(id: string): Promise<User> {

    return Promise.resolve({
        _id: id,
        name: "John Doe", 
        role: "user"
    })
}

type UserType = Awaited<ReturnType<typeof getUserData>>;