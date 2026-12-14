/* Multiplication Trainer */
var low = 3;
var high = 9;
var mistakes = "";
var questions = 5;
var score = 0;

function main() {
  setUp();
  for(let question = 1;question <= questions; question++) {
    score += askQuestion(question);
  }
  showStats();
}

function setUp() {
  let defaults = confirm("Keep defaults for question?");
  if (defaults == false) {
    low = changeVar("low");
    high = changeVar("high");
    questions = changeVar("questions");
  }
  else alert("Defaults kept");
}

function changeVar(variable) {
  let value = prompt("Choose your " + variable + " value") 
    value = parseInt(value);
    return value;
}

function askQuestion(question) {
  let score = 1;
  let multiplier = high - low + 1
  let a = Math.floor(Math.random()*multiplier) + low;
  let b = Math.floor(Math.random()*multiplier) + low;
  let calculated = a*b;
  let given = prompt("Question number " + question + ": What is " + a + "*" + b + "?");
  if (given != calculated) {
    mistakes += a + ", ";
    mistakes += b + "\n";
    score = 0;
    while (given != calculated)   { 
      given = prompt("Incorrect. Try again: " + a + "*" + b + "=?");
    }
   }
  alert("Correct!");
  return score;
}

function showStats() {
  let more = "any";
  let showTables = true;
  alert("You got " + score + " out of " + questions + " correct.");
  if (score == questions) {
    alert("Perfection");
  } else {
    alert("Here are your errors:\n" + mistakes);
  }
    while (showTables == true) {
      showTables = confirm("Do you want to study " + more +  " tables?");
  if (showTables == true) {
    factor = prompt ("Show table for which factor ( " + low + " - " + high +")?");
    showTable(factor);
    more = "more"
  }
    }   
}

function showTable(factor) {
  let table = "times table for " + factor + "\n";
  for (let line = low;line <= high;line++) {
  table += line + "*" + factor + "=" + line*factor + "\n";
  }
  alert(table);
}
 