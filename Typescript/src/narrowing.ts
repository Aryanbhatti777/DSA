
// type Admin = {
//     name: string ,
//     deleteAll: () => void
// }

// type TeamLead = {
//     name: string,
//     manageTeam: () => void
// }

// type User = {
//     name: string,
// }


// finding the role using conditions is called narrowing

// function performAction(user: Admin | TeamLead | User): void{

//     if ("deleteAll" in user) {
//         user.deleteAll();
//         console.log("Admin")
//     } else if ("manageTeam" in user) {
//         user.manageTeam();
//         console.log("Team lead")
//     } else {
//         console.log("User: "+ user.name)
//     }
// }

class Admin {
  name: string;

  deleteAll(): void {
    console.log(`${this.name} deleted all.`);
  }

  constructor(name: string) {
    this.name = name;
  }
}

class Manager{
    name: string
    manageTeam(): void{
        console.log(`${this.name} is managing the team`);
        
    }

    constructor(name: string) {
        this.name = name;
    }
}

class Employee{
    name: string
    constructor(name: string) {
        this.name = name;
    }
}

function greetUser(user: Admin | Manager | Employee): void { 
    if (user instanceof Admin) {
        console.log("Hello admin");   
    }

    if (user instanceof Manager) {
        console.log("Hello manager");
        
    }

    if (user instanceof Employee) {
        console.log("Hello Employee");
        
    }
}

const user = new Admin("Alice");
greetUser(user);