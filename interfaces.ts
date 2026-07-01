interface Person {
    name: string,
    age: number
};


interface User extends Person /* , Administrator, Tester */  {
    role: "USER" | "ADMIN",
    streak: number
};


const me: User = {
    name: "Umair",
    age: 20,
    role: "USER",
    streak: 5
};


console.log(me);