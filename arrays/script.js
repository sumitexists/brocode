let fruits = ['apple', 'orange', 'banana'];

console.log(fruits);
fruits.push('coconut');
console.log(fruits);
fruits.pop();
console.log(fruits);
fruits.unshift('mango');
console.log(fruits);
fruits.shift();
console.log(fruits);
console.log(fruits.length);
console.log(fruits.indexOf('apple'));
fruits.sort().reverse();

// for(let i = 0; i<fruits.length ; i++ ){
//     console.log(fruits[i]);
// }

for (let fruit of fruits){
    console.log(fruit);
}