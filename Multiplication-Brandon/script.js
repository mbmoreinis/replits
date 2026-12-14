var mistakes = 0;
var questions = 2;
var question = 1;

function main(){
  questions = prompt("Multiplication Trainer!\nHow many questions?");
  for (question = 1; question <= questions; question++) {   
    askQuestion();
  }
  if (mistakes == 0) alert("20/20! You have perfected this task!");
  else alert("You got " + (questions - mistakes) + " out of " + questions + " right the first time.");
  showTables(0);
}

function askQuestion(){
  let a = Math.floor(Math.random()*7+3);
  let b = Math.floor(Math.random()*7+3);
  let product = a*b;
  let answer = 0;
  let attempt = 0;
  while (answer != product){
    attempt++;
    answer = prompt("What is " + a + " * " + b + "?");
  } 
  alert("Correct!")
  if (attempt > 1) mistakes++;
}

function showTables(factor1){
  let product = 0;
  if (factor1 == 0) {
    factor1 = prompt("What factor would you like to study?");
  } 
  let table = "Times table for " + factor1 +"\n";
  for (let factor2 = 3; factor2 <= 9; factor2++){
    product = factor1 * factor2;
    table += factor1 + " * " + factor2 + " = " + product + "\n";
  }
  let another = confirm(table + "Show another table?");
  if (another == true) {
    showTables(0);
  }
}