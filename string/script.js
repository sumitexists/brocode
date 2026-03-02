// let username = ' Sumitexists ';

// console.log(username.charAt(0));
// console.log(username.indexOf("e"));
// console.log(username.lastIndexOf("s"));
// console.log(username.length);
// console.log(username.trim());
// console.log(username.toUpperCase());
// console.log(username.toLowerCase());
// console.log(username.repeat(4));
// console.log(username.startsWith(' S'));
// console.log(username.endsWith(' '));

// let phoneNumber = '123-456-7890';
// phoneNumber = phoneNumber.replaceAll("-",'');
// console.log(phoneNumber.padStart(7, '0')); // as well a padEnd

// const fullName = "Sumit singh";
// console.log(fullName.slice(0,7))
// console.log(fullName.slice(-3))
// let firstName = fullName.slice(0, fullName.indexOf(' '));
// let lastName = fullName.slice(fullName.indexOf(' ') + 1);

// console.log(`Your first name is ${firstName} and lastname is ${lastName}`);
let email = 'sumitsingh@gmail.com';
let username = email.slice(0 , email.indexOf('@'));
let extension = email.slice(email.indexOf('@') + 1 );
console.log(username);
console.log(extension);
