let guessInput = document.getElementById('number');
let check = document.getElementById('check');
let result = document.getElementById('result');
let restart = document.getElementById('restart');

let randomNum = Math.floor(Math.random() * 100) + 1;

check.addEventListener('click' , ()=>{
    let guess = Number(guessInput.value);
    if(guess< 1 || guess>100){
        result.textContent = "Enter a number b/w 1 to 100";
        result.style.color = "red"
    }
    else if(guess === randomNum){
        result.textContent = 'Congratulation ✨🎉, You guess it Right 💗';
        result.style.display = 'Green';
    }
    else{
        result.textContent = guess < randomNum ? "Too Low! Try again 👎" : "Too High! Try Again 👎";
        result.style.color = "yellow";
    }

    guessInput.value = "";
    guessInput.focus();
})


restart.addEventListener('click' , ()=>{
    randomNum = Math.floor(Math.random() * 100) + 1;
    result.textContent = "";
    check.disabled = false;
    restart.style.display = 'none';
    guessInput.focus() ;
})        
