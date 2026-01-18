
function greet(name, age) {
    return `Hello, name is : ${name} and Age is : ${age}!`;
    }
    console.log(greet("Alice", 34));
    console.log(greet("BOB"));


    // function expression
let square = function(i) {
    return i *i;
}
let res = square(5);    //function expression is hoisted 
console.log(res);       //function declaration is hoisted 

// single parameter
let squar = i =>  i * i;
console.log(squar(6));   

// mutiple parameter
let add = (a,b)=> a + b;
console.log(add(2, 3));
console.log(add(1,6));

// // without parameter
// const greet = () => "Hello, world!";
// console.log(greet());
