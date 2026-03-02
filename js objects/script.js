// object = a collection of related properties and/or methods can represent real world objects (people, products,places)
// object = {key : value , function()}

const person1 = {
    firstname : 'Spongebob',
    lastname : "Squarepants",
    age : 30,
    isEmployed : true,
    sayHello : ()=> { console.log("hi! I am spongbob ")},
    eat : function(){console.log("I am eating a krabby patty")}
    }


console.log(person1.firstname);


const person2 = {
    firstname : 'Pattrick',
    lastname : "Star",
    age : 42,
    isEmployed : true,
}

console.log(person2.age);
person1.eat();