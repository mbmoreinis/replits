var parts = ["abdomen","thorax","head","left","right","nose","blank"];
var nextPartId = 0;
var answer = getAnswer();
var answerLetters = Array.from(answer);
var guessedLetters = makeBlanks();
var gameOver = false;
setup();

function getAnswer(){
 let words = ["beast","operation","impress","hearing","melodic","inlay","scorch","fascinated","fight","statement","unhealthy","exchange","befall","changeable","terrible","show","equable","begin","submit","rambunctious","make","stingy","dedicate","sing","baby","like","jump","kind","muscle","guide","goldfish","idiotic","wide-eyed","scarf","reduce","error","tangible","aded","owntown","spy","difficult","rattle","increase","polish","delightful","talk","truculent","marvelous","view"];
 let index = Math.floor(Math.random()*words.length);
 let answer = words[index];
 console.log(answer);
 return answer;
}

function makeBlanks(){
 let blanks = answerLetters.length;
 let underScores = [];
 for (let i=0; i<answerLetters.length; i++) {
   underScores.push("_");
  }
 return underScores;
}

function checkBackground() {
  let snowman = document.getElementById("snowman");
  if (nextPartId == 4) {
   snowman.classList.add("yellowshift");
  }
  else if (nextPartId == 5) {
   snowman.classList.add("redshift");	
  }
  else if (nextPartId == 6) {
    youLose();
  }
}

function setup(){
  let snowman = document.getElementById("snowman");
  snowman.style.backgroundImage = "url('images/snow.jpg')";
  snowman.style.backgroundRepeat = "no-repeat";
  snowman.style.backgroundSize = "cover";
  snowman.style.backgroundColor = "C6D1D3";
  let guesses = document.getElementById("guesses");
  guesses.style.border="none"; 
  let guessButton = document.createElement("input");
  guessButton.setAttribute("id","guessButton");
  guessButton.addEventListener("click", simpleGuess);
  guessButton.innerHTML = "Guess";
  guesses.appendChild(guessButton); 
  guessButton.style.display="none";
  let feedback = document.createElement("p");
  feedback.setAttribute("id","feedback");
  feedback.innerHTML = "<h3>Guess my word!</h3>Enter a letter using the keyboard:";
  guesses.appendChild(feedback);
  let entryBox = document.createElement("input");
  entryBox.setAttribute("id","entryBox");
  entryBox.style.display="none";
  guesses.appendChild(entryBox);
  entryBox.addEventListener("keypress",function(event) {
    if (event.key ==="Enter") {
      event.preventDefault();
      document.getElementById("guessButton").click();
    }
  });
  makeKeyBoard();
}


function simpleGuess(){
      let guesses = document.getElementById("guesses");
      let letters = document.getElementById("feedback");
    let letterBox =document.getElementById("entryBox");
    let letter = letterBox.value;
    letterBox.value="";
      let message = "";
      if (checkLetter(letter) == true) {
        if (guessedLetters.join() == answerLetters.join()) {
          message = "You win! The answer was " + answer;
        }
        else {
          message = "Good guess! Your letters are now: <br>"+ guessedLetters;
        }
      }
      else {
        if (nextPartId == parts.length){
          message = "You lose! The answer was "+answer;
        }
        else {
          message = "Bad guess! Your letters are still: <br>"+ guessedLetters;
          badGuess();
        }
      }
      feedback.innerHTML = message;
    }		


function checkLetter(letter){
  let goodLetter = false;
  for(let index = 0;index < answerLetters.length;index++){
    if (answerLetters[index] == letter){
      goodLetter = true;
      guessedLetters[index] = letter;
    }
  }
  return goodLetter;
}

function playSnowman(){
  setup();
  let letter = "";
  while (gameOver == false){
    letter = prompt("Guess a letter");
    if (checkLetter(letter) == true){
      alert(guessedLetters);
    }
    else {
    alert("Bad guess! "+guessedLetters);
    badGuess();
    if (nextPartId == parts.length){
      alert("You lose! The answer was "+answer);
      gameOver = true;
    }
  }
  }		
}

function badGuess(){
  if (nextPartId < parts.length) {
    let nextPart = parts[nextPartId];
  checkBackground();
    let nextOne = document.getElementById(nextPart);
    nextOne.style.display="block";
    nextPartId++;
  }
}

function newgame() {

}

function makeKeyBoard() {
  let keyBoard = document.createElement("div");
  let guesses = document.getElementById("guesses");
  keyBoard.setAttribute("id","keyboard");
  guesses.appendChild(keyBoard);
  let alphabet = "a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z";
  const keyletters = alphabet.split(',');
  for (let i =0; i <26; i++) {
    makeKey(keyletters[i]);
  }
}

function makeKey(letter) {
  let newKey = document.createElement("button");
  newKey.innerHTML = letter;
  let keyBoard = document.getElementById("keyboard");
newKey.addEventListener('click', myFunc, false);
newKey.myParam = letter;
function myFunc(evt)
{
  keyGuess(evt.currentTarget.myParam);
}
  keyBoard.appendChild(newKey);
}

function keyGuess(letter){
      let guesses = document.getElementById("guesses");
      let letters = document.getElementById("feedback");
    let letterBox =document.getElementById("entryBox");
      let message = "";
      if (checkLetter(letter) == true) {
        if (guessedLetters.join() == answerLetters.join()) {
          message = "You win! The answer was " + answer;
        }
        else {
          message = "Good guess! Your letters are now: <br>"+ guessedLetters;
        }
      }
      else {
        if (nextPartId == parts.length){
          message = "You lose! The answer was "+answer;
        }
        else {
          message = "Bad guess! Your letters are still: <br>"+ guessedLetters;
          badGuess();
        }
      }
      feedback.innerHTML = message;
    }		

function youLose() {
  let endScreen = document.createElement("div");
  endScreen.setAttribute("id","endScreen");
  document.body.appendChild(endScreen);
  let console = document.getElementById("console");
  console.style.display="none";
  endScreen.addEventListener("click", function() { 
    location.reload();
  }); 
  endScreen.location="https://695074ab-ab52-4c6d-8d24-e0fa1c07b565-00-2hsx9c4lzarq6.worf.replit.dev/";
}