interface IUser {
    name: string;
    surname: string;
    age?: number;
    getFullName(): string;
}

let user1 = {
    name: "Іван",
    surname: "Іваненко",
    age: 20,
    getFullName: function (): string {
        return this.name + " " + this.surname;
    }
}
show(user1);

let user2 = {
    name: "Петро",
    surname: "Петренко",
    getFullName: function (): string {
        return this.name + " " + this.surname;
    }
}
show(user2);

let student = {
    name: "Олексій",
    surname: "Шкапенко",
    age: 30,
    rating: 12
}
// show(student); // Помилка компіляції: інтерфейс не повністю реалізований

function show(user: IUser): void {
    console.log("Ім'я: " + user.name);
    console.log("Прізвище: " + user.surname);
    if (user.age)
        console.log("Вік: " + user.age);
    console.log("Повне ім'я: " + user.getFullName());
}

interface Point {
    readonly x: number;
    readonly y: number;
}
let pt: Point = { x: 10, y: 20 };
console.log("X: " + pt.x + "  Y: " + pt.y);
//pt.x = 5; // Помилка компіляції - властивість доступна лише для читання