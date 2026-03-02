// .filter() = creates a new array by filtering out elements


let numbers = [1,2,3,4,5,6,7];

function isEven(element){
    return element % 2 === 0;
}

let evenNums = numbers.filter(isEven);

console.log(evenNums);


const ages = [16, 17,18,18,19,20,60];


function isAdult(element){
    return element >= 18 ;
}


console.log(ages.filter(isAdult));