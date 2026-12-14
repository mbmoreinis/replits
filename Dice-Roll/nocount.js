function rollDice(){
  var roll = Math.floor(Math.random()*6+1);
  alert(roll);
  if (roll == 6) alert("You win!");
  else {
    rollDice();
  }
}