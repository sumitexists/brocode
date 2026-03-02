const min = 1;
const max = 100;
const answer = Math.floor(Math.random() * (max - min + 1) ) + (min);

let attempts = 0;
let guess ;
let running = true;

while(running){
    guess = window.prompt(`Guess a number between ${min} and  ${max}`)
    guess = Number(guess);
    if (isNaN(guess)){
        window.alert('Please enter a valid number');
    }
    else if (guess<min || guess>max){
        window.alert(`Number should be min of ${min} and max of ${max}`);

    }
    else{
        attempts ++;
        if (guess < answer){
            window.alert("Too low , try again");

        }
        else if(guess > answer){
            window.alert("Too high, try again");
        }
        else{
            window.alert(`You guessed the right number in ${attempts} attempts.`)
        }
    }
}
