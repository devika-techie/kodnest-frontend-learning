class Emp {
    e_id;
    ename;
    esalary;
    

    work() {
        console.log("works");
    }

    meeting() {
        console.log("attend  a meeting");
    }
}
const e = new Emp();
e.e_id = 101;
e.ename = "Devika";
e.esalary = 35000;
console.log(e.e_id);
console.log(e.ename);
console.log(e.esalary);
e.work();
e.meeting();