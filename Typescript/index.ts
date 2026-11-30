// type SUM = (a: number, b: number) => number

// const sum: SUM = (a, b) => { return a + b }

// sum(4,"5")

function sum(a: number, b: number): number {
    return a + b;
}

type User = {
    _id: string,
    name: string,
    email: string
}

function greet(user: User): string{
    return `Hello, ${user.name}!`
}