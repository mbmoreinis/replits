/***************************************/
/****** INTERACTIVE CAESAR CIPHER ******/
/*********** by Carrie Jones ***********/
/***************************************/

/*  
  This is the SOLUTION code. 

 	Demo:
		https://replit.com/@CarolineRose/CaesarCipher-Interactive?v=1

	Starter code:
		https://replit.com/@CarolineRose/CaesarCipher-Interactive-StarterCode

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

const input = require('readline-sync');

// More than one function will need this, so make it global
let alpha = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Simple helper function to simulate pulling a random number
function randomize(max, min = 0) {
	return Math.floor(Math.random() * (max - min) + min);
}

// A function that creates a new string with the alphabet shifted
function getCipher(k) {
	// Create cipher by shifting lowercase within first 26 positions 
	// and then shifting uppercase within the last 26 positions
	let cipher = alpha.slice(k, 26) + alpha.slice(0, k) + alpha.slice((26 + k), 52) + alpha.slice(26, (26 + k));
	return cipher;
}

// Take in user's word or phrase and return encryption
function encrypt(string) {
	let key = randomize(22, 4); // restrict to shift at least 5 in either direction
  let cipher = getCipher(key);
	// Build encrypted word/phrase one character at a time
	let encrypted = "";
	for (let i = 0; i < string.length; i++) {
		if (alpha.includes(string[i])) {
			// Add from same position in cipher as original alpha
			encrypted += cipher[alpha.indexOf(string[i])]; 
		} else { 
			// If not an alpha character, keep the same
			encrypted += string[i]; 
		}
	}
	return encrypted;
}

function runProgram() {

	console.log("Here at Fort HardKnocks, we employ only the best encryption methods our cryptographers have to offer (which isn't much... we're new at this). Encrypt as many words or phrases as you wish; the encryption key will change each time. \n\nEnter 'QUIT' to end program.\n");

	// Ask user for new words to encrypt until they want to end it
	while (true) {
		let phrase = input.question("Please enter the text you would like to encrypt:\n");
		if (phrase.toUpperCase() === "QUIT") {
			break; // end while loop
		}
		console.log("\n>>> ENCRYPTION COMPLETE");
		console.log(`>>> ${encrypt(phrase)}\n`);
	}

	console.log("\nThanks for using Carrie's Quixotic Cryptography!\n");
}

// Give it a go!
runProgram();
