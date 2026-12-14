const form = document.querySelector("form");
const area = document.querySelector("div");
const height = document.getElementById("height");
const width = document.getElementById("width");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (Number(height.value) && Number(width.value)) {
    area.innerText = Number(height.value) * Number(width.value);
    area.style.height = `${Number(height.value) * 10}px`;
    area.style.width = `${Number(width.value) * 10}px`;
  }
});
