// function without parameter without return type
 function add1() {
     let a = 10;
     let b = 20;     console.log(a + b)
 }
add1();

// function with parameter without return type

 function add2(a,b) {
     console.log(a + b);
 }
 add2(20, 20);

// function without parameter with return type

 function add3() {
    let a = 11;
    let b = 8;
    return a + b;
}
 let result3 = add3();
 console.log(result3);

// function with parameter with return type

function add5(a,b) {
    return a + b;
}
let result4 = add5(50, 8);
console.log(result4);

// fuction declartion - hoisted
// fction call
 add(20, 20);

//  creating function
 function add(a,b) {
     console.log(a + b);
 }
