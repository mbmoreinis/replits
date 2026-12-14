/* HTML JS Test by Mr. M. */

// Create a global variable clickme for the button in index.html
var clickme = document.getElementById("click-me");

document.getElementById("title").innerHTML = "Mr. M.";
  
function clickMe(){
  // Display "Ouch!" when the button is clicked.
  alert("Ouch!");
  // Change the button to say, "Don't do that!"
  clickme.innerHTML = "Don't do that!"
  // Add an event listener for a click to run clickTwice()
  clickme.addEventListener("click", clickTwice);
}

function clickTwice(){
  // Create a paragraph, use any variable name
  let p = document.createElement("p");
  // Give the paragraph an id of "feedback"
  p.setAttribute("id", "feedback");
  // Give the paragraph the text "I told you not to click me."
  p.innerHTML = "I told you not to click me."
  // Append the paragraph as a child  of the test div
  document.body.appendChild(p);
  // Hide the button
  clickme.style.display="none";
}