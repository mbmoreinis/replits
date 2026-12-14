/* Nim Simple by Mr. M.*/
var count = 0;
/* playNim
 * Controls the start of the program
 */
function playNim(){
  let again = true;
  while (again == true){
    nimSimple();
    again = confirm("Play again?");
  }
  alert("Thanks for playing!");
}
/* userTurn
 * Gets the turn from the player
 */
function userTurn(){
  let turn = prompt("Choose 1, 2 or 3");
  turn = parseInt(turn);
  count += turn;
  alert("You counted "+ turn +". Count is now " + count);
}

/* computerTurn 
 * computer random turn
 */
function computerTurn(){
  let turn = 0; 
  if (count < 20) {
    turn = Math.floor(Math.random()*3)+1;
    if (count + turn >= 21) computerTurn(); 
  }
  else turn = 1;
  count += turn;
  alert("I count "+ turn + ".  Count is now " + count + ".");
}
/* nimSimple 
 * Play a round of nim.  User starts.
 */
function nimSimple(){
  count = 0;
  while (count < 21) {
    userTurn();
    if (count >= 21) alert ("I win!");
    else {
      computerTurn();
      if (count >= 21) alert ("You win!");
    }
  }
}