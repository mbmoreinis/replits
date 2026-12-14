/* Class Mastermind */

	
/* Functions */

/* Create the Secret Code */
// define function setCode to pull from six colors to randomly fill code with four values 0-5
function setCode(){
	for(var i=0; i<4; i++){
		code[i]=colors[Math.floor(Math.random()*6)];
	}
	console.log(code);
	return code;
}


/* Analyze the Guess */
// define function testGuess to analyze guess against code and produces feedback
function testGuess(code,guess){
	// initialize b, w, as 0;
	var b=0, w=0;
	// initialize tempCode and tempGuess arrays, as copies with array.slice(0);
	var tempCode = code.slice(0);
	var tempGuess = guess.slice(0);
	// count the blacks and erase tempcode and tempguess as you go - one loop
	for (var g=0;g<4;g++){
		if (tempGuess[g]==tempCode[g]) {
			b++;
			tempGuess[g]="";
			tempCode[g]="";
		}
	}	
	// count the whites and erase tempcode and tempguess as you go - two nested loops
	for (g=0;g<4;g++){
		for (var c=0;c<4; c++){
			if (tempGuess[g]==tempCode[c] && tempGuess[g]!=""){
				w++;
				tempGuess[g]="";
				tempCode[c]="";
				// use "continue" once a match is found in the inner loop
				continue;
			}
		}
	}
	// console.log the feedback
	console.log("Blacks = "+b+" and Whites equals "+w);
	// call the feedback function, sending it black and white counts
	var feedback=formatFeedback(b,w);
	// return the feedback
	return feedback;
}

function formatFeedback(b,w){
	var feedback=[]; 
	for (var i=0;i<b;i++){
		feedback[i]="b";
	}
	for (i=b;i<b+w;i++){
		feedback[i]="w";
	}
	// console.log("Feedback = "+feedback);
	return feedback;
}

/* Define function addTurn to make an array thisTurn from Guess and Feedback */
function addTurn(guess,feedback){
	// initialize thisTurn;
	var thisTurn=[];
	// set turnValues = 4 + length of feedback
	var turnValues=4+feedback.length;
	for (var i=0;i<turnValues;i++) {
		// if index 0 - 3, write guess sub index
		if (i < 4) {
			thisTurn[i]=guess[i];
		} 
		// if index > 3, write feedback sub index-4 to correct for position
		if (i > 3) {
			thisTurn[i]=feedback[i-4];
		}
	} // end loop	
	// console log thisTurn
	console.log("thisTurn = "+thisTurn);
  // NOTE: Once you get thisTurn console logged, comment out ALL OTHER console.logs except the code
	// return thisTurn
	return thisTurn;
} // end function	

/* Function to format turnRecords */
function formatTurnRecords(turnRecords,alertString){
	var thisGuess = "";
	alertString="";
	var thisFeedback = "";
	for (var row=0;row<turn;row++) {
		alertString = alertString.concat("<br />Guess "+(row+1)+" : ");
		thisGuess=turnRecords[row].slice(0, 4).join(" ");
		alertString = alertString.concat(thisGuess);
		alertString = alertString.concat(" || ");
		thisFeedback= turnRecords[row].slice(4, turnRecords[row].length).join();
		alertString = alertString.concat(thisFeedback);
		alertString = alertString.concat("\n");
	}
	return alertString;
}