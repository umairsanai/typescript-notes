abstract class Person {
    
    name: string;
    age: number;

    constructor (name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet(): void {
        console.log(`Hello, ${this.name}`);
    }

    // functions with abstract keyword mean that this function must
    // be implemented by the child deriving from this abstract class

    abstract performTask() : void;
}

class User extends Person {
    #user_id: number;

    constructor(name: string, age: number) {
        super(name, age);
        this.#user_id = Math.ceil(Math.random() * 1000);
    }

    async performTask(): Promise<void> {
        console.log(`Performing User tasks.....`);
    }
};


const umair = new User("Umair Anwar", 20);

umair.greet();
umair.performTask();
