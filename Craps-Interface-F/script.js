var board = document.getElementById("board");
var come = document.getElementById("come");
var play = document.getElementById("play");
var point = document.getElementById("point");
var roll = document.getElementById("roll");
var dice1 = document.getElementById("dice1");
var dice2 = document.getElementById("dice2");
var comeOut = 0;
var balance = 100;
var bet = 0;
var total = 0;
var balanceDisplay = document.getElementById("balance-display");
var totalBet = document.getElementById("total-bet");
balanceDisplay.innerHTML = balance;
var moneyBet = document.getElementById("moneyBet");

/* TAKE BET: pull bet value from moneyBet
 * Update bet with integer converted value
 * @param: none
 * @return none
 */
function takeBet() {
  let toBet = moneyBet.value;
  bet = parseInt(toBet);
  if (total + bet > balance){
    alert("You don't have enough for that bet.");
    bet = 0;
    moneyBet.value = 0;
  }
  else {
    total += bet;
    totalBet.innerHTML = total;
  }
}

/* ROLL DIE: rollDie() rolls 1 die, returns value
 * @param: none
 * @return 1D6
 */
function rollDice(die){
  let dieRoll = Math.floor(Math.random()*6) + 1;
  die.innerHTML = dieRoll;
  return dieRoll;
}

/* SHOOT: shoot() rolls 2 dice, returns sum
 * @param: none
 * @return sum of 2D6
 */
function shoot(){
  let d1 = rollDice(dice1);
  let d2 = rollDice(dice2);
  return d1 + d2;
}

/* REFRESH BOARD: Update Balance and bet 
 * @param: none;
 * @return:none;
 */
function refreshBoard(){
  balanceDisplay.innerHTML = balance;
  moneyBet.value = 0;
}
/* CALLER: caller() provides game feedback from parameters
 * @param roll, outcome (1=win, 2=lose, 3=roll again)
 * @return: none
 */
function caller(roller, outcome){
  let message = "You rolled a " + roller;
  if (outcome == 1) {
    message += ". You win!";
    balance += bet;
    refreshBoard();
  }
  else if (outcome == 2) {
    message += ". You lose!";
    balance -= bet;
    refreshBoard();
  }
  else message += ". Roll again.";
  console.log(message);
  roll.innerHTML = message;
}

/* PLAY CRAPS: playCrap() runs a craps game.
 * @param: none
 * @return: none;
 */ 
function playCraps(){
  play.style.display="none";
  come.style.display="block";
  roll.innerHTML = "Roll your comeout."
  play.innerHTML = "Play again?"
  moneyBet.addEventListener("click", () => {
    console.log(moneyBet.value);
  })
}

function rollComeout(){
  takeBet();
  if (bet == 0){
    roll.innerHTML = "You must place a bet first.";
  }
  else {
    come.style.display = "none";
    comeOut = shoot();
    if (comeOut == 7 ||comeOut == 11) {
      caller(comeOut, 1);
      play.style.display="block";
    }
    else if (comeOut < 4 ||comeOut == 12) {
      caller(comeOut, 2);
      play.style.display="block";
    }
    else {
      caller(comeOut, 3);
      point.style.display = "block";
    }
  }
}

function rollPointroll(){
  takeBet();
  pointRoll = shoot();
  if (pointRoll == 7) caller(pointRoll, 2);
  else if (pointRoll == comeOut) caller(pointRoll, 1);
  else{
    caller(pointRoll, 3);
  }
  if (end == true){
    point.style.display = "none";
    play.style.display="block"
  }
}