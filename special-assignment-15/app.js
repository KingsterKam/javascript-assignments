const item1 = "Shade Cloak";
const item2 = "Desolate Dive";
const item3 = "Vengeful Spirit";
const redemptionPrefix = "CODE-";
const randomNumber = Math.floor(Math.random() * 3);
let awardedItem;

if (randomNumber === 0) {
  awardedItem = item1;
} else if (randomNumber === 1) {
  awardedItem = item2;
} else {
  awardedItem = item3;
}

const randomDigits = Math.floor(Math.random() * 10000);
let redemptionCode = redemptionPrefix + randomDigits;

console.log(
  `${awardedItem} ability obtained! The length of your item name is ${awardedItem.length}. Use this code to redeem your prize: ${redemptionCode}.`,
);
