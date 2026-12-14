const clockDiv = document.querySelector("div");

function clock() {
  clockDiv.innerText = new Date().toLocaleTimeString();
}

clock();
setInterval(clock, 1000);
