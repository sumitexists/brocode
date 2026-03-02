// .reduce() = reduce the elements of an array to a single value


const price = [5,30,10,25,15,20];


const total = price.reduce(sum);

console.log(total);
function sum(accumulator, element){
    return accumulator + element ;
}