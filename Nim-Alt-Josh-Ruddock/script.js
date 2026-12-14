let pile = 0;
let userChoice = prompt("Casual or Impossible mode? (Type C or I)");


if (userChoice === "I") {
  while (pile < 21){ //perfect bot game loop
  inp = parseInt(prompt("Your turn! Total: " + pile)); //user turn
  checkValidity();
 
  pile += inp;
  checkLim();

  if (pile == 21){ //check if robot won yet
    alert("Robot wins! Total: " + pile);
    pile = 0;
    break;
  }
  
  botchoice = 1; //bot choice calculation
  for (let i = pile+1; i <= pile+3; i++){
    if (i%4 == 0 && i >= 4){
      botchoice = i-pile;
    }
  }
  
  pile += botchoice; 
  checkLim();
  alert("Robot adds " + botchoice + " chips! (Total: " + pile + ")");
 }
}
else if (userChoice == "C"){
  
  while (pile < 21){
    inp = parseInt(prompt("Your turn! Total: " + pile)); //user turn
    checkValidity();
    pile += inp;
    checkLim();

    if (pile == 21){ //check if robot won 
      alert("Robot wins! Total: " + pile);
      pile = 0;
      break;
    }

    botchoice = Math.floor(Math.random()*3)+1
    pile += botchoice; 
      checkLim();
    
      if (pile == 21){ //check if robot won 
        
        alert("Robot adds " + (botchoice-(tempPile-21)) + "! You win!");
        pile = 0;
        break;
      }
    
      alert("Robot adds " + botchoice + " chips! (Total: " + pile + ")");
     }
    
  }


/* checkLim checks if count is over 20
 * compare proposed count to count
 * set count to 21 if over
 * @params = none; 
 * @return = none;
 */
function checkLim(){
  tempPile = pile;
  if (pile > 21){
    pile = 21;
  }
}

function checkValidity(){
  if (inp > 3 || inp < 1 || isNaN(inp)){
    alert("Enter a whole number 1-3!")
    inp = parseInt(prompt("Your turn! Total: " + pile));
    checkValidity();
  }
}