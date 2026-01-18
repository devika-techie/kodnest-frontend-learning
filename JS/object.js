const emp = {
    e_id: 101,
    ename: "Anooj",
    esalary: 35000,
    work: function() {
        console.log(emp.ename + " works");
    },
    meeting: function() {
        console.log(emp.ename + " attend  a meeting");
    }
};
console.log(emp.e_id);
console.log(emp.ename);
console.log(emp.esalary);
emp.work();
emp.meeting();