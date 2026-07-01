
// NOTE: "satisfies" can be used without "as const" too.



type User = {
    name: string
};


/*
    We want that "me" should be constant (readonly) but it should also satisfy the shape
    of User type. if we type it like the line below, we make it of the type User, and 
    it's no longer 
    {
        readonly name: "Umair"
    }

    So, it can be modified like below.
*/

const me: User = {name: "Umair"} as const;

me.name = "Anwar";

console.log(me);


// But, we can solve this thing to have constant nature, and satisfying some type by:

const you = {name: "Someone else"} as const satisfies User;

you.name = "Umair";   // Error ==> Constant Nature
you.age = 20


const someone = {age: 40} as const satisfies User;   // Error ==> Doesn't satisfy the type User





// Another Use-case


type UserType = {
    name: string,
    age: number
}

const someUser = {
    user_id: 1,
    name: "Umair",
    age: 20,
    cnic: 4130612851431
} satisfies UserType;
