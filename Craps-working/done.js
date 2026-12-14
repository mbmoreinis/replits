function rollDie() {
   let dieRoll = Math.floor(Math.random() * 6) + 1;
   return dieRoll;
}

function shoot() {
   let d1 = rollDie();
   let d2 = rollDie();
   return d1 + d2;
}

function caller(roll, outcome) {
   let message = "You rolled a " + roll;
   if (outcome == 1) {
      message += ". You win!";
   } else if (outcome == 2) {
      message += ". You lose!";
   } else if (outcome == 3) {
      message += ". Roll again!";
   }
   alert(message);
}

function playCraps() {
 let pointRoll = 0;
 let comeOut = shoot();
 if (comeOut == 7 || comeOut == 11) {
    caller(comeOut, 1);
 } else if (comeOut == 2 || comeOut == 3 || comeOut == 12) {
    caller(comeOut, 2);
 } 
 else {
   caller(comeOut, 3);
    while (pointRoll != comeOut && pointRoll != 7) {
      pointRoll = shoot();
      if (pointRoll == 7) {
         caller(pointRoll, 2);
      } 
      else if (pointRoll == comeOut) {
         caller(pointRoll, 1);
      } 
      else caller(pointRoll, 3);
    }
  }
}