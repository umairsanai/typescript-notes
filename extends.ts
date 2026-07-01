interface Interface_1 {
    a: number,
    b: string
};

interface Interface_2 {
    c: boolean
};

interface Mixed extends Interface_1, Interface_2 {};

const mixed_var: Mixed = {
    a: 1,
    b: "something",
    c: true
};


console.log(mixed_var);