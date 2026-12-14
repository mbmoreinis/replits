var knockName = "Nobel";
var knockJoke = "No bell! That's why I knocked.";

function knockSimple(){
  var response = prompt("Knock knock");
  if (response == "go away") alert ("That's rude!");
  prompt(knockName);
  alert(knockJoke);
}
