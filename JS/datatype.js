// premitive

let a = 10;
console.log(typeof a);
console.log(a);

let b = 1.0789;
console.log(typeof b);
console.log(b);

let c = 'A';
console.log(typeof c);
console.log(c);

let c1 = 'Hello';
console.log(typeof c1);
console.log(c1);

let isValid= true;
console.log(typeof isValid);
console.log(isValid);

var paymode;
console.log(paymode);

var paymode1 = null;
console.log(typeof paymode1); //type of null object
console.log(paymode1);

// complex

let greet = function() {
    console.log("Hello everyone");
}
greet();

// array
const arr = [1, 2, 3]
console.log(arr);

// object key value pair declare
let obj = {
    name : "Devika",
    age : 23,
    height: 5.3
};
console.log(obj);
console.log(Object.keys(obj));
console.log(Object.values(obj));
console.log("name is: " + obj.name);
console.log("age is: " + obj.age);
console.log("height is: " + obj.height);