type User = {
  readonly _id: string;
  name: string;
  email: string;
  age: number;
  address?: {
    state: string;
  };
};

// optional chaining (?)

// function greet(user?: User): void {
//     console.log(user?.name);
//     console.log(user?.address?.state);

// }

// greet();

// Nullish operator

// The nullish operator (??) only works if the value if null or undefined 
function greet(user?: User): void {
  console.log(user?.address ?? "Hello"); // only prints hello if user.address is null or undefined
//   console.log(user?.address?.state);
}

greet({
    _id: "1",
    name: "Alice",
    email: "jlksdf",
    age: 40

})