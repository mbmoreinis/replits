var play = document.getElementById("play");
var classButtons = document.getElementById("classButtons");
var buttons = document.querySelectorAll('.buttons-container button');
var classInfo = document.getElementById('classInfo');
var classPic = document.getElementById('classPic');
var choice = document.getElementById('choice');
var monsterButtons = document.getElementById("monsterButtons");
var monsterInfo = document.getElementById("monsterInfo");
var playerActions = document.getElementById("playerActions");
var actionInfo = document.getElementById("actionInfo");
var marketplaceButton= document.getElementById("marketplaceButton");

var player = {
  name: "",
  class: "",
  health: 0,
  strength: 0,
  xp: 0,
  level: 1
};

var playerTurn = true;
var monsterTurn = false;
var currentMonster = {};

const monsters = [
  {
    name: "Goblin",
    strength: 50,
    health: 200
  },
  {
    name: "Dragon",
    strength: 200,
    health: 500
  },
  {
    name: "Skeleton",
    strength: 80,
    health: 150
  },
  // Add more monsters here
];

play.addEventListener('click', function() {
  classButtons.style.display = "block";
});

function classConstructor(className) {
  switch(className) {
    case 'knight':
      player = {
        name: "Borealis",
        class: "knight",
        health: 1200,
        strength: 150,
        xp: 0,
        level: 1
      };
      break;
    case 'holy_knight':
      player = {
        name: "Raikiri",
        class: "holy_knight",
        health: 2250,
        strength: 350,
        xp: 0,
        level: 1
      };
      break;
    case 'thief':
      player = {
        name: "aurora",
        class: "thief",
        health: 1000,
        strength: 150,
        xp: 0,
        level: 1
      };
      case 'itachi':
        selectedClass = {
          name: "itachi",
          class: "Assassin",
          strength: 8000,
          health: 2007,
          xp: 0
        };
        break;
      case 'ace':
        selectedClass = {
          name: "ace",
          class: "criminal",
          strength: 200,
          health: 750,
          xp: 0
        };
        break;
      case 'arlo':
        selectedClass = {
          name: "arlo",
          class: "cult",
          strength: 5,
          health: 100,
          xp: 0
        };
        break;
      case 'luna':
        selectedClass = {
          name: "luna",
          class: "mage",
          strength: 600,
          health: 1000,
          xp: 0
        };
        break;
      case 'kirito':
        selectedClass = {
          name: "kirito",
          class: "rogue",
          strength: 3000,
          health: 8000,
          xp: 0
        };
      break;
    // Add more cases for other classes
    default:
      player = { name: "Player", class: "Classless", strength: 0, health: 0, xp: 0, level: 1 };
  }

  classInfo.innerHTML = `
    <p>Name: ${player.name}</p>
    <p>Class: ${player.class}</p>
    <p>Strength: ${player.strength}</p>
    <p>Health: ${player.health}</p>
    <p>XP: ${player.xp}</p>
    <p>Level: ${player.level}</p>
  `;

  monsterButtons.style.display = "block";
}

function startBattle(monsterName) {
  currentMonster = monsters.find(monster => monster.name === monsterName);
  monsterInfo.innerHTML = `
    <p>Monster Name: ${currentMonster.name}</p>
    <p>Strength: ${currentMonster.strength}</p>
    <p>Health: ${currentMonster.health}</p>
  `;

  playerActions.style.display = "block";
  actionInfo.innerHTML = "It's your turn. Choose an action.";
  playerTurn = true;
  monsterTurn = false;
}

      function takeTurn(action) {
        if (playerTurn) {
          if (action === 'attack') {
            const playerDamage = Math.floor(Math.random() * (player.strength - 10 + 1)) + 10;
            const monsterDamage = Math.floor(Math.random() * (currentMonster.strength - 10 + 1)) + 10;

            currentMonster.health -= playerDamage;
            if (currentMonster.health <= 0) {
              actionInfo.innerHTML = `You defeated the ${currentMonster.name}!`;
              // Additional logic for winning the battle
            } else {
              player.health -= monsterDamage;
              if (player.health <= 0) {
                actionInfo.innerHTML = `You were defeated by the ${currentMonster.name}... Game Over.`;
                // Additional logic for losing the battle
              } else {
                actionInfo.innerHTML = `You attacked the ${currentMonster.name} for ${playerDamage} damage. <br> The ${currentMonster.name} attacked you for ${monsterDamage} damage.`;
                Additional logic for ongoing battle
              }
            }
          } else if (action === 'dodge') {
            // Logic for player dodging
          } else if (action === 'run') {
            // Logic for player running away
          } else {
            actionInfo.innerHTML = "Invalid action. Choose a valid action.";
          }
        }
      }

function goToMarketplace() {
  // Logic for marketplace where player can buy better weapons
}

function levelUp() {
  // Logic to level up player after gaining enough XP
}
function setup(){
  classButtons.style.display = "block";
  h2.style.display = "none" 
}

function showCharacter(charName){
  let playerOne = charName;
  let classPic = document.getElementById("classPic");
  classPic.innerHTML = charName.describe() + charName.illustrate(); 
  let myName = prompt("what do you want to name your character ?");
  playerOne.name = myName; 
}

