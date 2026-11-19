const form = document.getElementById("add-task-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const newTask = document.getElementById("new-task");
  console.log(newTask.value);
});

const newTask = document.getElementById("new-task");
newTask.addEventListener("keyup", function (e) {
  if (e.key == "Enter") {
    console.log("Enter key was pressed!");
  }
});

newTask.addEventListener("change", function (e) {
  console.log(newTask.value);
});
