/* Process PIN Entries against codes 
 * Each function is missing one line of code.
 * The function comments tell you all you need to know to include it. 
 */

/* Globals */
var code = [1,2,3,5];
var attempt = [0,0,0,0];

/* Function getCode 
 * Pulls values from the input children of element with id = "inputs".
 * Stores values in attempt array. Calls codeTest to compare values. 
 * Alerts access granted if all values match, or access denied if not. 
 * @param none
 * @return none
 */
function getCode(){
  // MISSING LINE
  let collection = inputs.children;
  for (let index = 0; index < 4; index++){
    attempt[index] = collection[index].value;
  }
  if (codeTest() == true) alert("Access Granted");
  else alert("Access Denied.");
}

/* Function codeTest
 * Compares each value in attemp array with corresponding value in code array.
 * Returns boolean value true of all items match, otherwise false.  
 * @param none
 * @return match
 */
function codeTest(){
  let match = true;
  for (let index = 0; index < code.length; index++){
    if (code[index] != attempt[index]) match = false;
  }
  // MISSING LINE
}