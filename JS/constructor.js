class Emp {
    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }
    

    work() {
        console.log(this.name + " works");
    }

    meeting() {
        console.log(this.name + " attend  a meeting");
    }
}
const e = new Emp("anooj", 102, 45000);

console.log(e.name);
console.log(e.id);
console.log(e.salary);
e.work();
e.meeting();

const e1 = new Emp("devika", 103, 48000);

console.log(e1.name);
console.log(e1.id);
console.log(e1.salary);
e1.work();
e1.meeting();