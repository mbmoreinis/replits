/* Guess Quit Program */
// create a function called guessGame
function guessGame() {
  // create guess and set equal to 0 
  let guess = 0;
  // create variable answer for a random integer 1-100
  let answer = Math.floor(Math.random() * 100) + 1;
  // display the answer for testing purposes only
  alert(answer);
  // loop while guess is not equal to answer or "q"
  while (guess != answer && guess != "q") {
    // set guess equal to asking user to "Guess a number, 1-100"
    guess = prompt("Guess a number, 1-100");
    // if guess equals answer display "Correct in [tries] tries!" 
    if (guess == answer) alert("Correct in " + tries + " tries.");
    // or if guess = "q" say "Quitter!"
    else if (guess == "q") alert("Quitter!");
    // or if guess is greater than answer display "Too high!" 
    else if (guess > answer) alert("Too high!");
    // or if guess is less than answer display "Too low!" 
    else if (guess < answer) alert("Too low!");
    // if it's none of those, say "Bad Input!"
    else alert("Bad input!");
    // end the loop
  }  
  // end the function
}