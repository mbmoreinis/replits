/* IMPORTANT: End all string assignment lines with + "\n"; */
/* Global Variables */
let days = 2;
/* enterDays();
 * Have the user enter the 7 days of the week in Spanish. Do this first
 * as a while loop, then as a for loop (convert without pseudocode)
 * @param: none
 * @return: none
 */
function enterDays(){
// create a spanishDays variable, set to "Dias de la semana: "
  let spanishDays = "Dias de la semana \n";
// create an index variable called day, set to 1
  let day = 1;
// loop while day <= days (global variable)
  while (day <= days) {
// prompt for the word for the next day of the week in Spanish
   spanishDays += prompt("Next day of the week in Spanish") + "\n";
// add that word to the end of spanishDays, plus a comma and space to separate them
// add 1 to day
    day++;
// close the loop
    }
// display spanishDays
  alert(spanishDays);
}

/* When done, duplicate this and call it "while.js"; then convert to a for loop. */