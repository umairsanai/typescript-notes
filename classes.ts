class User {
    
    private user_id: number;
    name: string;
    age: number;

    constructor (name: string, age: number) {
        this.user_id = Math.ceil(Math.random() * 1000);
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hello, ${this.name}`);
    }
}

const umair = new User("Umair Anwar", 20);

umair.greet();