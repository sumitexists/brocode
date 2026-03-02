// callback = a function that is passed as an argument to another function

// hey we are done then call the callback
hello(goodbye);
function hello(callback){
    console.log("Hello");
    callback();
}
function goodbye(){
    console.log("Goodbye");
}
function leave(){
    console.log("Leave!");
}