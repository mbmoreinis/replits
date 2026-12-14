questions = [["biggest park", 1, ["yosemite", "yellowstone", "acadia", "smokies"], "Yellowstone was the first National Park, created by President Ulysses S. Grant in 1872"]];

function play(){
  alert("You'll be given 4 choices.  Enter the number of the choice (1-4).")
  for (q = 0;q < questions.length; q++){
    output ="What is the "+questions[q][0]+"?\n";
    output += questions[q][2];
    let correct = prompt(alert(output));
    if (correct-1 == questions[q][1]) {
      alert("Correct!" + questions[q][3]);
    }
    else {
      alert("Wrong!" + questions[q][3]);
    }
  }
}