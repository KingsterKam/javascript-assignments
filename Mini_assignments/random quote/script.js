const getButton = document.getElementById("getQuote");
const addButton = document.getElementById("addQuote");
const quote = document.getElementById("quote");
const input = document.querySelector("input");

let listAmount = "4";

let quoteList = [
  "If there is no struggle, there is no progress",
  "The best way out is through",
  "Whatever you are, be a good one",
  "If the wind will not serve, take to the oars",
];

addButton.addEventListener("click", function (e) {
  e.preventDefault();

  quoteList.push(input.value);
  listAmount++;
  input.value = "";
});

getButton.addEventListener("click", function (e) {
  e.preventDefault();
  rand = Math.floor(Math.random() * listAmount);
  quote.innerText = quoteList[rand];
});
