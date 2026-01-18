//for loop
let num = 10;
for (let i = 1; i <= num; i++) {
    console.log(i);

}

//while loop 1 to 5

let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

// do while

let pin;
do {
    pin = Numbers(prompt("Enter pin:" ));
} while (pin !== 1234);
document.writeln("Access Granted!");

// for of loop

let fruits = ["Apple", "Banana", "Mango"];
for (let fruit of fruits) {
    console.log(fruit);
}
 //for in

const stu = {
    name : "Anu",
    id : 101,
    mark : 50,
};
for (let s in stu) {    
    console.log(stu[s]);
}

// for each
let numbers = [ 1, 2, 3, 4, 5];
numbers.forEach(n => {
    console.log(`Square of ${n} = ${n * n}`);
});

// --------------control flow modifiers..........

//break

for (let i = 1; i <= 5; i++) {
    if (i == 3) {
        break;
    }
    console.log(i);
}

//continue

for (let i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;
    }
    console.log(i);
}
