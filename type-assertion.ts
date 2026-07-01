/*

    "as" keyword

*/


const a: string | number = someWeirdResponse();


// may be a number, may be a string
console.log(a.toLowerCase());

// We are forcing Typescript
// Believe me Typescript, this is a string! So treat it as one!
console.log((a as string).toLowerCase());


function someWeirdResponse() : string | number {
    if (Math.random() <= 1)
        return `Hello there!`;
    return 99;
}
