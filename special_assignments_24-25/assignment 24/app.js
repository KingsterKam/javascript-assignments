const title = document.getElementById("page-title");
const firsttask = document.querySelector(".task");
const task = document.querySelectorAll(".task")[2];
const tasks = document.querySelectorAll(".task");

title.textContent = "Todays Tasks";
firsttask.classList.add("highlight");
task.classList.add("completed");

for (let tas of tasks) {
  tas.classList.remove("urgent");
}
