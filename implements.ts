
/*
    With "implements" keyword, we can check if a certain function satifies the structure 
    of a certain Interface or not.

    In this case, if MyTodo class satisifes the structure of Todo interface or not, 
    i.e. it contains all the properties with correct data-types (signature for functions) 
    as mentioned in the Todo interface or not.
*/


interface Todo {
  id: number;
  title: string;
  completed: boolean;
  toggle(): void;
}


class MyTodo implements Todo {
  id: number = 1;              // Matches type
  title: string = "Learn TS";  // Matches type
  completed: boolean = false;  // Matches type

  toggle(): void {             // Matches signature
    this.completed = !this.completed;
  }
}


class BadTodo implements Todo {
  id: string = "1";           // ❌ 
  title = "Learn TS";         // ❌
  completed: "yes" = "yes";   // ❌ 
  
  toggle(x: number): string { // ❌
    return "toggled";
  }
}