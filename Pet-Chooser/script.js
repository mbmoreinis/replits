function petChooser() {
  var pet = null;

  var allergic = prompt("are you allergic to pet fur (y/n)?");
  if (allergic == "y") {
    var cute = prompt("should your pet be cute or creepy (y = cute / n = creepy)?");
    if (cute == "y") {
      var noisy = prompt("should your pet be noisy (y/n)?");
      if (noisy == "y") {
        pet = "parrot";
      } // noisy
      else if (noisy == "n") {
        pet = "betta fish";
      }
    } // cute
    else if (cute == "n") {
      var play = prompt("do you want to play with the pet (y/n)?")
      if (play == "y") {
        pet = "tarantula";
      } // play
      else if (play == "n") {
        pet = "scorpion";
      } // not playable
    } // creepy
  } // allergic
  else if (allergic == "n") {
    var outside = prompt("do you like going outside (y/n)?")
    if (outside == "y") {
      var crowd = prompt("would you rather go with the crowd or be different (y = crowd / n = different?")
      if (crowd == "y") {
        pet = "dog";
      } // crowd
      else if (crowd == "n") {
        pet = "goat";
      } // no crowd
    } // outside
    else if (outside == "n") {
      var very = prompt("how cute should your pet be(y = very cute / n = medium cute")
      if (very == "y") {
        pet = "hamster";
      }
      else if (very == "n") {
        pet = "rat";
      }
    } // not outside
  } // not allergic
  alert("you should get a " + pet + "!");
}