type UserType = {
    readonly user_id: number,
    name: string,
    age: number,
    readonly cnic: number
}

const me: UserType = {
    user_id: 1,
    name: "Umair",
    age: 20,
    cnic: 4130612851431
};

me.name = "Umair Anwar";   // No Error! It can be changed
me.cnic = 0000000000;     // Error! It's readonly property.