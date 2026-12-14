/* Guess Quit Again Average Tries*/

/* Function newGame 
 * Tuns guessGame as long as again equals true. 
 * When play stops, display games played and adverage guesses.
 */
var tries = 0;
var games = 0;
function newGame() {
   var again = true;
   while (again == true) {
      if (games > 0) again = confirm("Do you want to play again?");
      if (again == true) {
         guessGame();
         games++;
      }
   }
   alert("You played " + games + " times, averaging " + tries / games + " guesses per game");
}
/* Function guessGame plays a guessing game
 * Users can stop play with "q"
 * Keeps track of guesses
 */

function guessGame() {
   var guess = 0;
   let answer = Math.floor(Math.random() * 100) + 1;
   alert(answer);
   while (guess != answer && guess != "q") {
      guess = prompt("Guess a number, 1-100");
      tries++;
      if (guess == answer) alert("Correct in " + tries + " tries!");
      else if (guess == "q") {
         games--;
         alert("Quitter!");
      }
      else if (guess > answer) alert("Too high!");
      else if (guess < answer) alert("Too low!");
      else alert("Bad Input!");
   }
}