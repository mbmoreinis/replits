/* Guess Quit Again Average Tries*/

/* Function newGame 
 * Tuns guessGame as long as again equals true. 
 * When play stops, display games played and adverage guesses.
 */

// define function newGame

  // create integer variable tries, set to 0
  
  // create integer variable games, set to 0

  // create a Boolean variable again, set to true

  // loop as long as again is true 

    // if games > 0 ask to play again with again set to a confirm

    // if again is true run the guessGame function

    // add 1 to games

    // close the loop

  // display "You played [games] times with an average of [tries/games] guesses per game"

  // close the function

/* Function guessGame plays a guessing game
 * Users can stop play with "q"
 * Keeps track of guesses
 */

// create a function called guessGame

  // create guess and set equal to 0 

  // create tries and set equal to 0 

  // create variable answer and generate a random integer 1-100
  let answer = Math.floor(Math.random()*100)+1;
  // display the answer for testing purposes only

  // loop while guess is not equal to answer or "q"

    // set guess equal to asking user to "Guess a number, 1-100"

    // add one to tries

    // if guess equals answer display "Correct in [tries] tries!" 

    // or if guess is "q" open a code block

    // subtract 1 from games

    // say "Quitter!"

    // close the code block

    // or if guess is greater than answer display "Too high!" 

    // or if guess is less than answer display "Too low!" 

    // if it's none of those, say "Bad Input!"

    // end the loop

  // end the function
