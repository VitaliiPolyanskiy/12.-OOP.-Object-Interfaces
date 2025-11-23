interface IUser {
    name: string;
    surname: string;
    age?: number;
    getFullName(): string;
}

let user1 = {
    name: "Иван",
    surname: "Иванов",
    age: 20,
    getFullName: function (): string {
        return this.name + " " + this.surname;
    }
}
show(user1);

let user2 = {
    name: "Петр",
    surname: "Петров",
    getFullName: function (): string {
        return this.name + " " + this.surname;
    }
}
show(user2);

let student = {
    name: "Алексей",
    surname: "Алексеев",
    age: 30,
    rating: 12
}
// show(student); // Ошибка компиляции: интерфейс не полностью реализован

function show(user: IUser): void {
    console.log("Имя: " + user.name);
    console.log("Фамилия: " + user.surname);
    if (user.age)
        console.log("Возраст: " + user.age);
    console.log("Полное имя: " + user.getFullName());
}

interface Point {
    readonly x: number;
    readonly y: number;
}
let pt: Point = { x: 10, y: 20 };
console.log("X: " + pt.x + "  Y: " + pt.y);
//pt.x = 5; // Ошибка компиляции - свойство доступно только для чтения