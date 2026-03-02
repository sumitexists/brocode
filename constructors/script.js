// constructor = special method for defining the properties and methods of objects

function Car(make, model, year , color){

    this.make = make ,
    this.model = model,
    this.year = year,
    this.color = color
    this.drive = function(){console.log(`You drive ${this.model}`)}
}

const car1 = new Car('Ford', "Mustang", '1967', 'red')
console.log(car1.make)
console.log(car1.model);
console.log(car1.color);
console.log(car1.year);
car1.drive();
const car2 = new Car('Scorpio', "N", '2024', 'white')
console.log(car2.make);
console.log(car2.model);
console.log(car2.color);
console.log(car2.year);
car2.drive();