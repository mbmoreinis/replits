var turns = 0;
function rollDice(){
  var roll = Math.floor(Math.random()*6+1);
  alert(roll);
  turns++;
  if (roll == 6) {
    alert(6);
    alert("You won in "+ turns + " turns.");
  }
  else {
    rollDice();
  }
}