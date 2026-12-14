const Borealis = new Character("Borealis","knight");
console.log(Borealis.describe());
let classPic = document.getElementById("classPic");
classPic.innerHTML = Borealis.illustrate();
const Raikiri = new Character("Raikiri","holy_knight");
// const aurora = new Character("aurora","theif");
// const itachi = new Character("itachi","assassin");
// const ace = new Character("ace","criminal");
// const arlo = new Character("arlo","cult");
// const luna = new Character("luna","mage");
// const kirito = new Character("kirito","rogue");
// function broadcast(message){
//   classpic.innerHTML = describe();
// }
