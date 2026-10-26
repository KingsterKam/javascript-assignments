let shoppingList = ["milk", "bread", "eggs"];

shoppingList.push("cheese");
shoppingList.unshift("fruit");
shoppingList.pop();
shoppingList.splice(2, 1);

const pantryItems = ["flour", "sugar"];
let combinedList = shoppingList.concat(pantryItems);

console.log(shoppingList);
console.log(combinedList);
