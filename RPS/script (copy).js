var playerPick = "";
var cpuPick = 1;
let actions = ["Rock", "Paper", "Scissors"]

function playerRock(){
  playerPick = "Rock";
  cpuAction();
}

function playerPaper(){
  playerPick = "Paper";
  cpuAction();
}

function playerScissors(){
  playerPick = "Scissors";
  cpuAction();
}

function cpuAction(){
  cpuPick = actions[Math.floor((Math.random() * 3)];
  console.log(cpuPick);
}





// /* Global Variables */

// var crown = document.getElementById("crown");
// crown.style.display = "none";
// var d1 = 0;
// var d2 = 0;
// var board = document.getElementById("board");
// var come = document.getElementById("come");
// var play = document.getElementById("play");
// var point = document.getElementById("point");
// var pointRoll = 0;
// var bets = document.getElementById("bets");
// var comeOut = 0;
// var money = 100;
// var balanceD = document.createElement("div");
// balanceD.id="balanceD";
// balanceD.innerHTML="balance: $"+money;
// bets.appendChild(balanceD);
// var betI = document.createElement("input");
// betI.id="betI";
// betI.value = 0
// let roll = document.createElement("p");
// bets.appendChild(betI);
// var placeBet = document.createElement("button");
// placeBet.innerHTML = "Place bet";
// placeBet.addEventListener("click", takeBet);
// bets.appendChild(placeBet);
// table=document.getElementById("betI");
// var bet = table.value;

// /* ROLL DIE: rollDie() rolls 1 die, returns value
//  * @param: none
//  * @return 1D6
//  */
// // function rollDice(){
// //   let dieRoll = Math.floor(Math.random()*6) + 1;
// //   return dieRoll;
// // }

// /* SHOOT: shoot() rolls 2 dice, returns sum
//  * @param: none
//  * @return sum of 2D6
//  */
// function shoot(){
//   d1 = Math.floor(Math.random()*6) + 1;
//   d2 = Math.floor(Math.random()*6) + 1;
// }

// /* CALLER: caller() provides game feedback from parameters
//  * @param roll, outcome (1=win, 2=lose, 3=roll again)
//  * @return: none
//  */
// function caller(roller, outcome){
//   let message = "You rolled a " + d1 + " and a " + d2 + " for a " + roller;
//   if (outcome == 1) {
//     message += ". You win!";
//     crown.style.display = "block";
//     play.style.marginTop = "0px";
//   }
//   else if (outcome == 2) message += ". You lose!";
//   else message += ". Roll again.";
//   console.log(message);
//   roll.innerHTML = message;
// }

// /* PLAY CRAPS: playCrap() runs a craps game.
//  * @param: none
//  * @return: none;
//  */ 
// function playCraps(){
//   board.appendChild(roll);
//   play.style.display="none";
//   come.style.display="block";
//   roll.innerHTML = "Roll your comeout.";
//   play.innerHTML = "Play again?";
//   crown.style.display = "none";
// }

// function rollComeout(){
//   roll.innerHTML = "You rolled a " + d1 + " + " + d2 + " roll again";
//   come.style.display = "none";
//   shoot();
//   comeOut = d1 + d2;
  
//   point.style.display = "block";
//   if (comeOut == 7 ||comeOut == 11) {
//     caller(comeOut, 1);
//     play.style.display="block";
//     point.style.display = "none";
//     come.style.display = "none";
//   }
//   else if (comeOut < 4 ||comeOut == 12) {
//     caller(comeOut, 2);
//     play.style.display="block";
//     point.style.display = "none";
//     come.style.display = "none";
//   }
//   else {
//     caller(comeOut, 3);
//     point.style.display = "block";
//   }
// }

// function rollPointroll(){
//   let end = true
//   shoot();
//   pointRoll = d1 + d2;
//   if (pointRoll == 7) caller(pointRoll, 2);
//   else if (pointRoll == comeOut) caller(pointRoll, 1);
//   else{
//     caller(pointRoll, 3);
//     end = false
//   }
//   if (end == true){
//     point.style.display = "none";
//     play.style.display="block"
//   }
// }

// function takeBet(){
//   let bet= table.value;
//   money -= bet;
//   alert("You bet " + bet + ".You have " + money + " left.");
//   let pass = document.createElement("button");
//   pass.innerHTML = "Pass";
//   pass.addEventListener("click", passBet);
//   board.appendChild(pass);
//   let nopass = document.createElement("button");
//   nopass.innerHTML = "No Pass";
//   nopass.addEventListener("click", nopassBet);
//   board.appendChild(nopass);
// }