
function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

const firstNumber = getFirstElement([1, 2, 3]); // firstNumber is of type number | undefined
let firstString = getFirstElement(["a", "b", "c"]); // firstString is of type string | undefined

// we use dynamic type T to make the function generic. It can accept an array of any type and return the first element of that type. If the array is empty, it will return undefined. the type of array we pass to the function will determine the type of T and return value;

if (typeof firstNumber === 'number') {
    firstNumber.toFixed(2); // this is valid because firstNumber is of type number
}