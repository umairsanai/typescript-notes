type User = {
    name: string,
    age: number
};

const me = {
    name: "Umair",
    fatherName: "Anwar",
    age: 20
};

function greet(user: User) {
    console.log(`Hello, Mr. ${user.name}. You are ${user.age} years old!`);
}


greet(me);
// greet({name: "Umair", fatherName: "Anwar", age: 20});    // ERROR!

// This is the behaviour of Typescript! Learn more about this if this is confusing.