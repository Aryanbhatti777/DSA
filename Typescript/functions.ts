// type SUM = (a: number, b: number) => number

// const sum: SUM = (a, b) => { return a + b }

// sum(4,"5")

// function sum(a: number, b: number): number {
//     return a + b;
// }

// type User = {
//     _id: string,
//     name: string,
//     email: string
// }

// function greet(user: User): string{
//     return `Hello, ${user.name}!`
// }

// function greetByPrint(user: User): void{
//     console.log(`Hello ${user.name}`);

// }


// never returns


// function greetNothing(user: User): never {
//     throw new Error(`Hello ${user.name}`)
// }

// greet({
//     _id: "lsdjflsd",
//     name: "Aryan",
//     email: "l;sdjfds"
// })


// optional parameters
// we cannot keep optional parameters at start. they will be at end always


// function greetUser(name: string, age?: number): void {
//   console.log(`Hello ${name}, and your age is ${age}`);
//   if (age !== undefined) {
//     if (age > 18) {
//       console.log("You are an adult");
//     } else console.log("you are not an adult");
//   }
// }

// greetUser("Aryan", 19);


// function default parameters

// function greetUserWithDefault(name: string, age: number = 19): void{

//     console.log(`Hello ${name}, your age is ${age}`);
// }

// greetUserWithDefault("Aryan", 49)


// Rest parameters

// function sumAll(...nums: number[]): number{

//     return nums.reduce((acc, curr) => acc + curr, 0);
// }

// console.log(sumAll(1, 2, 3));
