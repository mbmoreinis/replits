public class RouteCipher
{
	/** A two-dimensional array of single-character strings, instantiated in the constructor */ 
	private String[][] letterBlock;

	/** The number of rows of letterBlock, set by the constructor */ 
	private int numRows;

	/** The number of columns of letterBlock, set by the constructor */ 
	private int numCols;

	/**
	 * Places a string into letterBlock in row-major order. 
	 * @param str the string to be processed
	 * Postcondition:
	 *   if str.length() < numRows * numCols, "A" is placed in each unfilled cell
	 *   if str.length() > numRows * numCols, trailing characters are ignored
	 */

	private void fillBlock(String str)
	{ /* to be implemented in part (a) */ 
    int k = 0;
    for(int r = 0; r < numRows; r++) {
      for(int c = 0; c < numCols; c++) {
        if( k < str.length() ) { 
          String letter = str.substring(k, k + 1);
          letterBlock[r][c] = letter;
          k++;
        }
        else
          letterBlock[r][c] = "A";
      }
    }
	}
	/** Extracts encrypted string from letterBlock in column-major order.
	 *  Precondition: letterBlock has been filled
	 *  @return the encrypted string from letterBlock
	 */
	private String encryptBlock()
	{ /* implementation not shown  
	  /* - the code below is Fr Chris' 
	   * - try not looking at it unless you need a hint 
	   */
		String code="";
		for (int c=0; c<numCols; c++)
			for(int r=0; r<numRows; r++){
				//if (!letterBlock[r][c].equals("A"))
					code+=letterBlock[r][c];
			}
	 	return code;
	}
	 /** Encrypts a message.
	  * @param message the string to be encrypted
	  * @return the encrypted message;
	  * if message is the empty string, returns the empty string */
	public String encryptMessage(String message)
	{ /* to be implemented in part (b) */ 
    if( message.length() >= numRows * numCols ) {
      fillBlock(message);
      message = message.substring( numRows * numCols );
      return encryptBlock() + encryptMessage(message);
    }
    else {
      fillBlock(message);
      return encryptBlock(); //"Mte eati dmnitgAhA".
    }
	}
	// There may be instance variables, constructors, and methods that are not shown.
	// Including these, written by Fr Chris to get this to work with the tester class
	// If you need a hint, look at this, but this info was not available during the AP exam.
	public RouteCipher(int rows, int cols){
		this.letterBlock=new String[rows][cols];
		this.numRows=rows;
		this.numCols=cols;
	}
	public String showFillBlock(String message){
		fillBlock(message);
		String result="";
		for (int r=0; r<numRows; r++)
		{
			for(int c=0; c < numCols; c++)
			{
				result+="["+letterBlock[r][c]+"]";
			}
			result+="\n";
		}
		return result;
	}
}
