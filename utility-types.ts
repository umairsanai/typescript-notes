
/*
    Utility Type    | Transformation
    ----------------|----------------------------------------
    Partial<T>      | All properties optional (?)
    Required<T>     | All properties required
    Readonly<T>     | All properties read-only
    Pick<T, K>      | Select specific properties
    Omit<T, K>      | Remove specific properties
    Record<K, T>    | Create object type with keys K and values T

*/


type User = {
    name: string,
    age: number,
    role: "ADMIN" | "USER"
    car?: string
}


// Partial<Type> makes all the fields optional
type UserForUpdate = Partial<User>

// Required<Type> makes all the fields required
type SeniorEngineer = Required<User>;

// Nothing to comment
type JuniorEngineer = User;

// Readonly<Type> makes all the fields of the type readonly. Super handy
type Admin = Readonly<User> & {role: "ADMIN"};

// Pick<Type, Union> takes  the type, and only returns a type with the fields in Union
type Person = Pick<User, "name" | "age">;

// Omit<Type, Union> does the opposite i.e. omits the fields of Union from the type 
// and returns that new type

// OR Person = Omit<User, "role" | "car">


const me: Admin = {
    name: "Umair",
    age: 20,
    role: "ADMIN",
    car: "Honda City 2015"
};

// me.name = "Umair Anwar";   // Error! since, it's READ-ONLY

console.log("\n\n\n", me, "\n\n");





// Partial Utility Type Example:


type Student = {
    name: string;
    matric_percentage: number;
};

type FSC_Student = {
    fsc_marks: number,
    expected_score: number
};

function logUser(basic_info: Student, fsc_info?: Partial<FSC_Student>) : void {
    let user = `\nName: ${basic_info.name}\nMatric Percentage: ${basic_info.matric_percentage}\n`;
    
    if (fsc_info?.fsc_marks)
        user += `FSC Marks: ${fsc_info.fsc_marks}\n`;
    
    if (fsc_info?.expected_score)
        user += `Expected Score: ${fsc_info.expected_score}\n`;

    console.log(user);
}


type myType = {
    [key: string]: number
}


logUser({
    name: "Umair",
    matric_percentage: 69.69
});

logUser({
    name: "Umair",
    matric_percentage: 69.69
}, {
    expected_score: 95
});

logUser({
    name: "Umair",
    matric_percentage: 69.69
}, {
    fsc_marks: 69.69
});

logUser({
    name: "Umair",
    matric_percentage: 69.69
}, {
    fsc_marks: 69.69,    
    expected_score: 95
});