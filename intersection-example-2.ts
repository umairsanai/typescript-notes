type Person = {
    name: string,
    age: number,
    role: "USER" | "ADMIN"
};

type User = Person & {
    role: "USER"
};

type Admin = Person & {
    role: "ADMIN"
};

const me: Admin = {
    name: "Umair Anwar",
    age: 20,
    role: "ADMIN",
};