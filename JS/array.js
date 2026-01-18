// [] brackets
let num = [1, 2, 3];
console.log(num);

// constructors - new keyword
let colors = new Array("red", "pink", "blue", "green");
console.log(colors);

// array method 
// add element
colors.push("white"); //last
console.log(colors);
colors.unshift("orange"); //first
console.log(colors);
console.log(colors[4]); //accesing

// remove element
colors.pop();  //last
console.log(colors);
colors.shift();  //first
console.log(colors);

// modify and accesing element
let color = new Array("red", "pink", "blue", "green", "yellow");
console.log(color);
// array.splice (stratbindex deletecount item1, item2...)
console.log(color.splice(2,2, "black", "orange"));  //delete 2element 2nd position to 2element
console.log(color);

console.log(colors.slice(1, 2)); //extract mark
console.log(color);

let subarr = colors.slice(1, 2);
console.log(subarr);
console.log(color);


