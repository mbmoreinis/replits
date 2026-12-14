public class Main 
{
	public static void main(String[] args){

    /* Since fillBlock is meant to be called in part b
       you will need to complete both parts a and b
       before testing */

		RouteCipher example1 = new RouteCipher(2,4);
		String ex1="Surprise";
		String ex1out= example1.encryptMessage("Surprise");
		System.out.println("Example 1-\""+ex1+"\"\n"+example1.showFillBlock(ex1)+"Encrypts to \""+ex1out+"\"");
		
    RouteCipher example2 = new RouteCipher(3,5);
		String ex2="Meet at noon";
		String ex2out= example2.encryptMessage(ex2);
		System.out.println("\nExample 2-\""+ex2+"\"\n"+example2.showFillBlock(ex2)+"Encrypts to \""+ex2out+"\"");

    RouteCipher example3 = new RouteCipher(2,3);
		String ex3="Meet at midnight";
		String ex3out= example3.encryptMessage(ex3);
		System.out.println("\nExample 1-\""+ex3+"\"\n"+example3.showFillBlock(ex3)+"Encrypts to \""+ex3out+"\"");

	}
}
