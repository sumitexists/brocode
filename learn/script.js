/*console.log(`Hello, world!`);
console.log(`I like pizza`);

window.alert(`This is an alert`);
window.alert(`I like pizza`);
*/

// document.getElementById(`myH1`).textContent = `Hello`;
// document.getElementById(`myp`).textContent = `My pizza`;

//let x = 120;
//let age = 25;
//let price = 10.99;
//let gpa = 2.1;


//let firstname = 'Bro';
//let favouriteFood = 'pizza';
//let gmail = 'bro123@gmail.com'

//let online = false;
//let forSale = true;

/*let name = 'Sumit singh';
let age = 21;
let inCollege = true;

document.getElementById(`p1`).textContent = `Your name is ${name}`;
document.getElementById(`p2`).textContent = `You are ${age} years old`;
document.getElementById(`p3`).textContent = `Are you in college : ${inCollege}`; */


/* operator precedence 
(), ** , / * % , + -
*/

/*document.getElementById("button").onclick = function(){
    username = document.getElementById("myText").value;
    document.getElementById('myH1').textContent = `Hello ${username}` ;
}*/

// let age = window.prompt("How old are you?")
// age = Number(age);
// age +=1
// console.log(age, typeof age);

// let x;
// let y;
// let z;
// x = Number(x);
// y  = String(y);
// z = Boolean(z);
// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);

const PI = 3.14159;
let radius ;
let circumfernce ;
document.getElementById("button").onclick = () => {
    radius = document.getElementById("myText").value ;
    radius = Number(radius);
    circumfernce = 2*PI*radius;
    document.getElementById("myH3").textContent = `Circumference of the circle is ${circumfernce} cm`;

}


