/* FUNCTION main() 
 * Gets purchasing info for red Sketcher sneakers by asking for your size (integer). 
 * myShoes is an array that contains the pairs of sneakers you have.  
 * You have $90 to spend. buySketchers(size) gets you the shoes - if you can afford
 * them. Shipping is $16.80.  Some sizes cost more.  https://amzn.to/49XEvrz
 * @param: none
 * @return: none
 */

function main(){
  myShoes = ["\nblue Fayvas - $29.99"];
  let size = prompt("Your sneaker size - no half sizes, sorry!");
  alert("OK, let's see if you can buy Red Sketchers in your size for $97 or less.");
  myShoes.push(buySketchers(size));
  alert("Here is your current shoe collection: "+ myShoes.toString());
}

/* FUNCTION buySketchers(size) 
 * Tries to buy red Sketchers with the money you have for the size you want.  
 * It uses an inventory array holding prices by size based on https://amzn.to/49XEvrz on 3/19
 * If they have any in your size, and you can afford it, it returns 
 * "red Sketchers - $[price]" but if not, it returns " and $90 to spend."
 * @param size (integer)
 * @return (string literal)
 */

function buySketchers(size) {
  let inventory = [0,0,0,0,0,0,0,59.98,76.49,79.95,0,81.43,76.48,0,0,0];
  let price = inventory[size];
  let shipping = 16.80; 
  let total = price + shipping;
  if (total <= 97.00) return "\nred Sketchers - $" + price;
  else return "\nand $90 to spend.";
}