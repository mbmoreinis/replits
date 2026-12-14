// global variables
var knockName = "wooden shoe"; // why capital N?
var punchLine = "Wooden shoe like to know!";

/* Simple */
function knock() {
  prompt("Knock Knock!");
  prompt(knockName);
  alert(punchLine); // why alert and not prompt?
}

/* Better */
function knockCheck() {
  prompt("Knock Knock!");
  var answer = prompt(knockName); // why start with a var?
  if (answer == knockName+" who?") {  // oh, THAT'S why.
    alert(punchLine);
  }
  else {
    alert("Huh?");
  }
}

/* Best Version */
// User keeps getting chances to ask ... no way out except through. 
function knockAgain() {
  prompt("Knock Knock!");
  ask();
}

/* Ask Loop */
// This is a separate function so that it can "call itself" in line 39 (recursion) - VERY hard to imagine!
function ask() {
  var answer = prompt(knockName);
  if (answer == knockName + " who?") {
    alert(punchLine);
  }
  else {
    ask();
  }
}

function sayKnock(){
  let response = prompt("Knock knock!");
  if (response != "Who's there?") {
    alert("You're supposed to say Who's there?");
    sayKnock();
  }
}

/* Random Jokes */
// This gets a random number 1-6 and picks a random knock-knock joke.  Needs 4 more jokes! 
function knockRandom() {
  var rand6 = Math.floor(Math.random()*6)+1;
  
  if (rand6 == 1){
    knockName = "wooden shoe";
    punchLine = "Wooden shoe like to know!";
  }
    
  else if (rand6 == 2){
    knockName = "Amish";
    punchLine = "You don’t look like a shoe!";
  } 
  // et cetera: add more here
  else {
    knockName = "knockName";
    punchLine = "punchLine";
  }
  
  prompt("Knock Knock!");
  ask();
}
