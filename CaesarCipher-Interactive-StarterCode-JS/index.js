/***************************************/
/****** INTERACTIVE CAESAR CIPHER ******/
/*********** by Carrie Jones ***********/
/***************************************/

/*  
  This is the STARTER code. 
	Feel free to fork it to your own account and practice!

 	Demo:
		https://replit.com/@CarolineRose/CaesarCipher-Interactive?v=1

	Solution:
		https://replit.com/@CarolineRose/CaesarCipher-Interactive

  Find more examples and practice problems here: 
 		https://carolista.github.io/student-resources/
*/

/*
	A classic Caesar Cipher merely shifts the alphabet to the right by 
	k positions (the key). So if k = 6, "a" becomes "g", "s" becomes "y", 
	"W" becomes "C", etc. For this program, your goals are:
		- Accept user input of a word or phrase
		- Generate a "random" key``
		- Return the encrypted word or phrase to the user
		- Keep asking the user for another word or phrase to encrypt
		  until they choose to stop.
	A few requirements:
		- You may allow non-alpha characters in the user input, but they
		  should not be encrypted (just returned in place as before).
		- Make sure the "random" key shifts the alphabet at least 5
		  positions in either direction.
		- The encrypted word or phrase should retain case sensitivity.
		- User helper functions to break up smaller tasks needed by
		  functions with a broader scope.
		- Execute the interactive program in a runProgram() function
		  that calls other functions as needed.
		- Each time a user inputs a new word/phrase, the key and cipher should change.
*/

// TODO: Create an input variable to import the readline-sync library


// TODO: If you need any other global variables, initialize them here


// Write a simple helper function to simulate pulling a random number
function randomize(max, min = 0) {

	// TODO: return a 'random' number
	// HINT: You'll need the Math library

}

// Write a function to produce a shifted alphabet
function getCipher(k) {

	// TODO: return a single string representing the shifted alphabet

}

// Take in user's word or phrase and return encryption
function encrypt(string) {

	// TODO: make use of helper functions to produce encrypted word/phrase

}

// Interact with user
function runProgram() {

	// TODO: Write some introductory text

	// TODO: Ask user for new words to encrypt until they want to end it
	
}

// Give it a go!
runProgram();
