// function declaration = define a reusable block of code that performs a specific task

//function expression = a way to define functioon as values or variables

// const hello = function(){
//     console.log("hello");
// }

// hello();

// setTimeout(hello, 3000);


// setTimeout(function(){
//     console.log("Hello");
// }, 3000);


const numbers = [1,2,3,4,5,6];
console.log(numbers.map(function(element){
    return Math.pow(element, 3);
}))
