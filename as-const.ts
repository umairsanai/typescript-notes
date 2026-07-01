
/*
    "as const" is a great feature of Typescript used for non-primitive types like 
    Arrays, and Objects to make them truly constant, and not let any thing isside them change.
    It's essentially the whole variable and everything inside readonly.
*/

const obj = {
    name: "Umair",
    age: 20
} as const;


const colors = ["Red", "Green"] as const;

obj.name = "Someone else";         // ERROR
console.log(obj);


colors.push("Yellow");            // ERROR
console.log(colors);