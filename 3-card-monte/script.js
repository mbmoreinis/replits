var button = document.getElementById("play");
button.style.width = "150px";
button.style.height = "50px";

var display = document.createElement("h3");
display.innerHTML = "press to play 3 card monte";

var win = document.createElement("h2");
win.style.color = "white";

document.body.appendChild(display);
document.body.appendChild(win);

var b1;
var b2;
var b3;
var cCard;
play.addEventListener("click", playGame);

function playGame(){
  cCard = Math.floor(Math.random()*3 + 1);
  win.style.display = "none";
  display.innerHTML = "press to show cards"
  button.innerHTML = "display choices";
  play.removeEventListener("click", playGame);
  button.addEventListener("click", displayChoices);
}

function displayChoices(){
display.innerHTML = "Pick a card, one of them is correct!";
  
  button.style.display = "none";
  b1 = document.createElement("button");
  b1.innerHTML = "One";
  document.body.appendChild(b1);
  b1.removeEventListener("click", displayChoices);
  b1.addEventListener("click", guessedOne)

  b2 = document.createElement("button");
  b2.innerHTML = "Two";
  document.body.appendChild(b2);
  b2.addEventListener("click", guessedTwo)

  b3 = document.createElement("button");
  b3.innerHTML = "Three";
  document.body.appendChild(b3);
  b3.addEventListener("click", guessedThree)

  b1.style.backgroundColor = "MediumSeaGreen";
  b2.style.backgroundColor = "MediumSeaGreen";
  b3.style.backgroundColor = "MediumSeaGreen";
}

function guessedOne(){
  if(cCard == 1){
    win.innerHTML = "YOU WIN";
    win.style.backgroundColor = "green";
  }
  else{
    win.innerHTML = "YOU LOSE";
    win.style.backgroundColor = "red";
  }
  display.style.display = "none";
  win.style.display = "block";
  hideButtons();
  playAgain();
}

function guessedTwo(){
  if(cCard == 2){
    win.innerHTML = "YOU WIN";
    win.style.backgroundColor = "green";
  }
  else{
    win.innerHTML = "YOU LOSE";
    win.style.backgroundColor = "red";
  }
  display.style.display = "none";
  win.style.display = "block";
  hideButtons();
  playAgain();
}

function guessedThree(){
  if(cCard == 3){
    win.innerHTML = "YOU WIN";
    win.style.backgroundColor = "green";
  }
  else{
    win.innerHTML = "YOU LOSE";
    win.style.backgroundColor = "red";
  }
  display.style.display = "none";
  win.style.display = "block";
  hideButtons();
  playAgain();
}

function hideButtons(){
  b1.style.display = "none";
  b2.style.display = "none";
  b3.style.display = "none";
}

function playAgain(){
  button.innerHTML = "Play";
  button.style.display = "block";
  display.innerHTML = "Would you like to play again?";
  display.style.display = "block";
  button.removeEventListener("click", displayChoices);
  button.addEventListener("click", playGame);
}