// creates the ingredients list
const ingredients = [
  "Moonpetal",
  "Dragons Breath",
  "Glimmerwood Bark",
  "Frogs Eye",
  "Rabbits Foot",
  "Troll Drool",
];

// creates two variables, potionName and potionEffect
let potionName;
let potionEffect;

// makes a random number, searches for it in the ingredients list, then puts it in a variable called item 1 before cutting that ingredient out of the list so you can't have it again. Repeats for all 3 items
let rand1 = Math.floor(Math.random() * 6);
let item1 = ingredients[rand1];
ingredients.splice(rand1, 1);
let rand2 = Math.floor(Math.random() * 5);
let item2 = ingredients[rand2];
ingredients.splice(rand2, 1);
let rand3 = Math.floor(Math.random() * 4);
let item3 = ingredients[rand3];

// creates a variable called brewedIngredients and adds my items to it before printing it out
const brewedIngredients = [];
brewedIngredients.push(item1, item2, item3);
console.log(brewedIngredients);

// Makes a potion name for each option and what the potion will do, with a chance for failure
if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Dragons Breath") &&
  brewedIngredients.includes("Frogs Eye")
) {
  potionName = "Potion of Leapfire";
  potionEffect =
    "You can jump very high one time, causing a burst of harmless flames upon landing";
} else if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Dragons Breath") &&
  brewedIngredients.includes("Rabbits Foot")
) {
  potionName = "Potion of Fortune";
  potionEffect =
    "You feel your mouth heat up. Dealing damage with flames gives a small chance to drop gold";
} else if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Dragons Breath") &&
  brewedIngredients.includes("Troll Drool")
) {
  potionName = "Potion of Igniter";
  potionEffect =
    "You shoot one harmless blue fireball that follows you and emits light for a limited time";
} else if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Glimmerwood Bark") &&
  brewedIngredients.includes("Frogs Eye")
) {
  potionName = "Potion of Luminescents";
  potionEffect = "All trails begin to glow a dim blue";
} else if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Glimmerwood Bark") &&
  brewedIngredients.includes("Rabbits Foot")
) {
  potionName = "Potion of Hustle";
  potionEffect = "Your footsteps become completely silent for a limited time";
} else if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Glimmerwood Bark") &&
  brewedIngredients.includes("Troll Drool")
) {
  potionName = "Potion of Slime-Skin";
  potionEffect =
    "Your skin grows super slippery, making you immune to being grabbed";
} else if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Frogs Eye") &&
  brewedIngredients.includes("Rabbits Foot")
) {
  potionName = "Potion of Luck";
  potionEffect = "Grants a slightly higher jump height and luck increased";
} else if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Frogs Eye") &&
  brewedIngredients.includes("Troll Drool")
) {
  potionName = "Potion of Slumber";
  potionEffect = "User falls into a deep sleep";
} else if (
  brewedIngredients.includes("Moonpetal") &&
  brewedIngredients.includes("Rabbits Foot") &&
  brewedIngredients.includes("Troll Drool")
) {
  potionName = "Potion of Moonlit Luck";
  potionEffect = "Grants an increased critical hit chance";
} else if (
  brewedIngredients.includes("Dragons Breath") &&
  brewedIngredients.includes("Glimmerwood Bark") &&
  brewedIngredients.includes("Rabbits Foot")
) {
  potionName = "Potion of Grace";
  potionEffect =
    "You can dodge the next attack, leaving behind a harmless puff of glowing smoke";
} else if (
  brewedIngredients.includes("Dragons Breath") &&
  brewedIngredients.includes("Glimmerwood Bark") &&
  brewedIngredients.includes("Troll Drool")
) {
  potionName = "Potion of Sparkwood";
  potionEffect =
    "You gain temporary immuniy to fire damage as your mouth starts leaking a glowing green mucus";
} else if (
  brewedIngredients.includes("Dragons Breath") &&
  brewedIngredients.includes("Frogs Eye") &&
  brewedIngredients.includes("Rabbits Foot")
) {
  potionName = "Potion of Lucky Leap";
  potionEffect = "Gives a double jump that shoots out minimum damage flames";
} else if (
  brewedIngredients.includes("Dragons Breath") &&
  brewedIngredients.includes("Frogs Eye") &&
  brewedIngredients.includes("Troll Drool")
) {
  potionName = "Potion of Spitball";
  potionEffect = "Burp out a hihgly corrosive and sticky green bubble";
} else if (
  brewedIngredients.includes("Dragons Breath") &&
  brewedIngredients.includes("Troll Drool") &&
  brewedIngredients.includes("Rabbits Foot")
) {
  potionName = "Potion of Leap-Flame";
  potionEffect = "Grants a double jump that leaves behind glowing ooze";
} else if (
  brewedIngredients.includes("Glimmerwood Bark") &&
  brewedIngredients.includes("Frogs Eye") &&
  brewedIngredients.includes("Troll Drool")
) {
  potionName = "Potion of Glimmerbog";
  potionEffect = "You are unable to slip on any wet surfaces";
} else if (
  brewedIngredients.includes("Glimmerwood Bark") &&
  brewedIngredients.includes("Rabbits Foot") &&
  brewedIngredients.includes("Troll Drool")
) {
  potionName = "Potion of Glimmerfoot";
  potionEffect = "Grants a chance to not take damage on hit";
} else {
  potionName = "Black Dust";
  potionEffect = "Failed Potion";
}

// prints out the potion name and effect
console.log(`You have obtained the ${potionName}. ${potionEffect}`);
