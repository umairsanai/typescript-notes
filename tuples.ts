type StringNumberTuple = readonly [string, number];

const user: StringNumberTuple = ["Umair", 20];

user[0] = "Anwar";

console.log(user);

// However, it isn't always just two values (first string, second number) 
// We can push to the user too.

user.push("2nd Year CS @ GIKI");


// To make it constant, and immutable, we maek it readonly.


// NOTE:  Just remove the "readonly" keyword from the first line, and see the effect.

console.log(user);