var rockButton = document.getElementById("rock-button");
var paperButton = document.getElementById("paper-button");
var scissorsButton = document.getElementById("scissors-button");
var userHandImage = document.getElementById("user-hand-img");
var console = document.getElementById("robot-choice-display");
var userWins = 0;
var userChoice = 0;
/* 
0 = rock
1 = paper
2 = scissors
*/

rockButton.addEventListener("click", chooseRock);
paperButton.addEventListener("click", choosePaper);
scissorsButton.addEventListener("click", chooseScissors);

rockButton.addEventListener("click", runRound);
paperButton.addEventListener("click", runRound);
scissorsButton.addEventListener("click", runRound);
//
const beats = [2,0,1];
const relation = ["rock", "paper", "scissors"];

function chooseRock(){
  userChoice = 0;
  userHandImage.src = "images/rockhand.png";
}
function choosePaper(){
  userChoice = 1;
  userHandImage.src = "images/paperhand.png";
}
function chooseScissors(){
  userChoice = 2;
  userHandImage.src = "images/scissorshand.png";
}

//func() user #rounds input



function runRound(){
  let robotChoice = Math.floor(Math.random() * (2 - 0 + 1)) + 0;

  console.innerHTML = "Robot chose " + relation[robotChoice];
 
  if (userChoice == robotChoice){ //draw
    
    console.innerHTML += ", draw!";
  }
  else if (robotChoice == beats[userChoice]){ //user won
    
    console.innerHTML += ", you won!";
  } 
  else{ //robot won
    
    console.innerHTML += ", robot won!"
  }
  
}

