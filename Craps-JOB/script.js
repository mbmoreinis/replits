/* Jeff: This is a refactoring of a version that only used alert() 
 * so the function definitions are not correct.
 * This seems related: 
 * https://webdeveloper.com/community/223548-elementsetattributeonclick/
 */

/* Globals */
var games = 0;
var comeOut = 0;
var firstRoll = true;
var count = 0;
var play = document.getElementById("play");
var board = document.getElementById("board");
var roll = document.getElementById("roll");
play.addEventListener("click", playCraps); // so you can start the game

/* PLAY CRAPS: playCrap() runs the first craps game.
 * @param: none
 * @return: none;
 */ 
function playCraps(){
  games++;
  roll.innerHTML = "Game " + games + ": Roll your come out";
  changeButton("Come Out", playCraps, rollComeOut)
}

/* CHANGE BUTTON changeButton changes label & event listener
 * changeButton('label',func1); // Last arg is optional if no need to add a handler.
 * changeButton('label'func1, func2); // Standard use
 * changeButton('label',null, func3); // 2nd arg can be null, false, 0, anything that casts to false.
 * @param: label, action
 * @return: none
 */ 
function changeButton(label,removefunc,addfunc) {
    play.innerHTML = label; // Or whatever you have now.
    if (addfunc) {
        play.addEventListener('click',addfunc);
        console.log('Added listener',addfunc.name );
    }
    if (removefunc) {
        play.removeEventListener('click',removefunc );
        console.log('Removed listener',removefunc.name);
    }
}

/* ROLL DIE: rollDie() rolls 1 die, returns value
 * @param: none
 * @return 1D6
 */
function rollDie(){
  let dieRoll = Math.floor(Math.random()*6) + 1;
  return dieRoll;
}

/* SHOOT: shoot() rolls 2 dice, returns sum
 * @param: none
 * @return sum of 2D6
 */
function shoot(){
  let d1 = rollDie();
  let d2 = rollDie();
  return d1 + d2;
}

/* CALLER: caller() provides game feedback from parameters
 * @param roll, outcome (1=win, 2=lose, 3=roll again)
 * @return: none
 */
function caller(which, roll, outcome){
  let message = "You rolled a " + roll;
  if (which == 1) {
    message += " for your comeout.";
  }
  else message += " for your point roll.";
  if (outcome == 1) message += ". You win!";
  else if (outcome == 2) message += ". You lose!";
  else if (outcome == 3) message += ". Roll again!";
  console.log(message)
  return message;
}

function rollComeOut(){
  comeOut = shoot();
  if (comeOut == 7 || comeOut == 11) {
    roll.innerHTML = caller(1, comeOut,1);
    changeButton("Play again?", rollComeOut, playCraps);
  }
  else if (comeOut == 2 || comeOut == 3 || comeOut == 12){
    roll.innerHTML = caller(1, comeOut,2);
    changeButton("Play again?", rollComeOut, playCraps);
  }
  else {
    roll.innerHTML = caller(1, comeOut,3);
    changeButton("Point Roll", rollComeOut, rollPointRoll);
  }
}

function rollPointRoll(){
  pointRoll = shoot();
  if (pointRoll == 7){
    roll.innerHTML = caller(2, pointRoll, 2);
    changeButton("Play again?", rollPointRoll, playCraps);
  }
  else if(pointRoll == comeOut){
    roll.innerHTML = caller(2, pointRoll, 1);
    changeButton("Play again?", rollPointRoll, playCraps);
  }
  else {
    roll.innerHTML = caller(2, pointRoll, 3);
  }
}