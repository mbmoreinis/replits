/* Nim Simple by Mr. M.*/
var count = 0;
var trainer = false;
/* playNim
 * Controls the start of the program
 */
function playNim(){
  let again = true;
 while (again == true) {
   trainer = confirm("Use the trainer?");
   nimSimple();
 again = confirm("Play again?");
 } 
   alert ("Thanks for playing!");

  }
 

  
/* userTurn
 * Gets the turn from the player
 */
function userTurn(){
  let turn = prompt("Choose 1, 2 or 3");
  turn = parseInt(turn);
  if (turn > 0 && turn < 4){ 
    count += turn;
    alert("You counted "+ turn +". Count is now " + count);
  }
  else {
    alert ("Turn must be 1, 2, or 3.");
    userTurn();
  }
}

/* computerTurn 
 * computer random turn
 */
function computerTurn(){
  // stub
  let turn = 0;
  if (trainer == true){
    if (count == 20) turn = 1;
    else if (count % 4 == 0) turn = Math.floor(Math.random()*3)+1;
    else turn = 4 - (count % 4);
  }
  else {
    if (count < 18) turn = Math.floor(Math.random()*3)+1;
    else if (count == 18) turn = 2;
    else turn = 1;
  }
  count += turn;
  alert("I counted "+ turn +". Count is now " + count);
}

/* nimSimple 
 * Play a round of Nim.  Player starts.
 */
 function nimSimple(){
 count = 0;
  while  (count < 21) {
    userTurn();
    if (count >= 21){
       alert ("I won!");
    }
    else {
      computerTurn()
    
    if (count >= 21) { 
       alert ("you won!");
    }
    }
  }
}