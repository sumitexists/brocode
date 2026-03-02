// class = (ES6 feature) provides a more structured and cleaner way to work with objects compared to traditional constructor function
// ex. static keyword, encapsulation , inheritance

class Product{
    constructor(name, price){
        this.name = name ;
        this.price = price;
    }
    displayProduct(){
        console.log(`Product : ${this.name}`);
        console.log(`Price : $${this.price.toFixed(2)}`);
    }  

    calculateTotal(salesTax){
        return this.price + (this.price * salesTax)
    }
}

const tax= 0.05;
const Product1 = new Product("Shirt", 19.99);
const Product3 = new Product("Pants", 22.50);
const Product2 = new Product("Underware", 100.00);

Product1.displayProduct();

const total = Product1.calculateTotal(tax)

console.log(`Total price (with tax) : $${total.toFixed(2)} `);