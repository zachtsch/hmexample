const wordDiv = document.querySelector<HTMLDivElement>('#word')!
const lettersDiv = document.querySelector<HTMLDivElement>('#letters')!
const guessesLeftDiv = document.querySelector<HTMLDivElement>('#guessesLeft')!
const winDiv = document.querySelector<HTMLDivElement>('#winOrLose')!

const img = document.querySelector<HTMLImageElement>('#snowperson')!
let gl = 9
let play = true;
const word = ranWord()
const set = new Set<string>();
function imgURL(x:number){
    return `https://zachtsch.github.io/img/snowperson_${x}.png`
}
img.src = imgURL(9)
document.addEventListener('keyup',(e)=>{
    if(!play) return;
    const key = e.key.toLowerCase();
    if(!'abcdefghijklmnopqrstuvwxyz'.includes(key) || set.has(key)) return;
    set.add(key)
    if(!word.includes(key)){
        gl--;
    }
    updateDisplay()
})

function updateDisplay(){
    wordDiv.innerText = [...word].map(c=>set.has(c) ? c : '_').join(' ')
    lettersDiv.innerText = [...set].join(' ');
    guessesLeftDiv.innerText = `Guesses Left: ${gl}`
    img.src=imgURL(gl)
    if(gl <= 0){ lose(); return }
    if(!wordDiv.innerText.includes('_')) win()
}

function win(){
    play = false;
    winDiv.innerHTML="You win<br />Word was " + word
}

function lose(){
    play = false;
    winDiv.innerHTML="You lose<br />Word was " + word
}