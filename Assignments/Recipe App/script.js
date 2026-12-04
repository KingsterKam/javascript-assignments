const form = document.querySelector("#searchForm");
const search = document.querySelector("#searchBar");
const cookie = document.querySelector("#chocolatechipcookie");
const title = document.querySelector("#title");
const inputForm = document.querySelector(".bottomRight");
const dryList = document.querySelector("#dryList");
const wetList = document.querySelector("#wetList");
const instructionsList = document.querySelector("#instructionsList");
const createRecipe = document.querySelector("#createRecipe");
const reveal = document.querySelector("#reveal");
let target = document.querySelectorAll(".target");

const recipes = [cookie];

form.addEventListener("submit", function (e) {
  e.preventDefault();
  target.forEach((el) => el.classList.add("hidden"));
  recipes.forEach((recipe) => recipe.classList.add("hidden"));
  let query = search.value.toLowerCase().replaceAll(" ", "");

  for (const recipe of recipes) {
    if (recipe.id.includes(query)) {
      recipe.classList.remove("hidden");
      break;
    }
  }
});

document.getElementById("submit").addEventListener("click", function (e) {
  e.preventDefault();
  target = document.querySelectorAll(".target");
  const div = document.createElement("div");
  div.id = title.value.toLowerCase().replaceAll(" ", "");
  div.classList.add("target");
  const h1 = document.createElement("h1");
  h1.innerText = title.value;
  const ingredients = document.createElement("h2");
  ingredients.innerText = "Ingredients";
  const dryIngredients = document.createElement("h3");
  dryIngredients.innerText = "Dry Ingredients";
  const wetIngredients = document.createElement("h3");
  wetIngredients.innerText = "Wet Ingredients";
  const instructions = document.createElement("h3");
  instructions.innerText = "Instructions";
  const ulDry = document.createElement("ul");
  const ulWet = document.createElement("ul");
  const dryItems = dryList.children;
  const wetItems = wetList.children;
  const instructItems = instructionsList.children;
  const dryDiv = document.createElement("div");
  const wetDiv = document.createElement("div");
  const instructOl = document.createElement("ol");
  dryDiv.id = "dry";
  wetDiv.id = "wet";
  instructOl.classList.add("instructions");
  for (let i = 0; i < dryItems.length; i++) {
    const liDry = document.createElement("li");
    liDry.innerText = dryItems[i].value;
    ulDry.appendChild(liDry);
  }
  for (let i = 0; i < wetItems.length; i++) {
    const liWet = document.createElement("li");
    liWet.innerText = wetItems[i].value;
    ulWet.appendChild(liWet);
  }
  for (let i = 0; i < instructItems.length; i++) {
    const liInstruct = document.createElement("li");
    liInstruct.innerText = instructItems[i].value;
    instructOl.appendChild(liInstruct);
  }

  dryDiv.appendChild(ulDry);
  wetDiv.appendChild(ulWet);
  div.appendChild(h1);
  div.appendChild(ingredients);
  div.appendChild(dryIngredients);
  div.appendChild(dryDiv);
  div.appendChild(wetIngredients);
  div.appendChild(wetDiv);
  div.appendChild(instructions);
  div.appendChild(instructOl);
  document.body.appendChild(div);
  recipes.push(div);
  div.classList.toggle("hidden");
  if (title.value !== "") {
    createRecipe.classList.toggle("hidden");
    reveal.classList.toggle("hidden");
    wetList.replaceChildren();
    dryList.replaceChildren();
    instructionsList.replaceChildren();
    title.value = "";
  }
});

document
  .getElementById("dryIngredient")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const dryInput = document.createElement("input");
    dryList.appendChild(dryInput);
  });

document
  .getElementById("wetIngredient")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const wetInput = document.createElement("input");
    wetList.appendChild(wetInput);
  });

document.getElementById("instruct").addEventListener("click", function (e) {
  e.preventDefault();
  const instructionsInput = document.createElement("input");
  instructionsList.appendChild(instructionsInput);
});

reveal.addEventListener("click", function (e) {
  e.preventDefault();
  if (createRecipe.classList.contains("hidden")) {
    createRecipe.classList.toggle("hidden");
    reveal.classList.toggle("hidden");
  }
});
