// No method chaning

let username = window.prompt("Enter your username : ");

username = username.trim();
let letter = username.charAt(0);
letter = letter.toUpperCase();
let extrachar = username.slice(1);
extrachar = extrachar.toLowerCase();
console.log(letter + extrachar);

//method chaning
username = username.trim().charAt(0).toUpperCase() + username.slice(1).toLowerCase();
console.log(username);