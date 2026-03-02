// getter = special method that make a propery readable

// setter = special method that makes a property writeable

// validate and modify a value when a reading/writing a property

class Reactangle{
    constructor(width, height){
        this.width = width;
        this.height = height;
    }

    set width(newWidth){
        if (newWidth > 0){
            this._width = newWidth;
        }
        else{
            console.error("Width must be a positive error")
        }

    }
    set height(newHeight){
        if (newHeight > 0){
            this._height = newHeight;
        }
        else{
            console.error("Height must be a positive error")
        }

    }

    get width(){
        return this._width;
    }
    get height(){
        return this._height;
    }
    get area(){
        return this._width*this._height;
    }
}



const reactangle = new Reactangle(3, 2);
reactangle.width = 5;
reactangle.height = 6;
console.log(reactangle.width);
console.log(reactangle.height);
console.log(reactangle.area)