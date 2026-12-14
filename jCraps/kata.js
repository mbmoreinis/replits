/* Craps Kata 
 * NEW PRACTICES: 
 * Using JavaScript block comment documentation 
 * Remove Comments: delete one-line comments but not documentation
 * Pseudocode no longer prompts you to end comment blocks
 * Add indentations as you code
 */ 


/* ROLL DIE: rollDie() rolls 1 die, returns value
 * @param: none
 * @return 1D6
 */
// define a function called rollDie, no parameters
// create a variable called dieRoll, set to random 1-6
// add a line to return the variable value


/* SHOOT: shoot() rolls 2 dice, returns sum
 * @param: none
 * @return sum of 2D6
 */
// define a function called shoot, no parameters
// create a variable d1, set equal to rollDie's return value
// create a variable d2, set equal to rollDie's return value
// return sum of d1 + d2 


/* CALLER: caller() provides game feedback from parameters
 * @param roll, outcome (1=win, 2=lose, 3=roll again)
 * @return: none (THIS IS DIFFERENT THAN YESTERDAY)
 */
// define function caller, taking roll and outcome parameters
// create a string variable named message, set to "You rolled a +[roll]"
// if the outcome argument is 1, add "You win!" to the message
// otherwise if the outcome argument is 2, add "You lose!" to message
// otherwise add "Roll again!" to message
// alert the message


/* PLAY CRAPS: playCrap() runs a craps game.
 * @param: none
 * @return: none;
 */ 
// create a function called playCraps
// create a variable called pointRoll, set equal to 0
// create a variable comeOut, set equal to return value of shoot
// if comeOut is 7 or 11, use caller to say say the roll + "you win!"
// otherwise if comeout is 2, 3 or 12, say the roll + "you lose!"
// otherwise use caller to say the roll + "Roll again!"
// start a while loop while pointRoll is neither comeOut or 7
// shoot a new pointRoll value
// if pointRoll = 7, use caller to say the roll + "you lose!"
// otherwise if pointRoll = comeOut, use caller to say the roll + "you win!"
// otherwise use caller to say the roll + "Roll Again!"
// that's the end of the while loop. 