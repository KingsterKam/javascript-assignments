const toDoList = [
  " Grocery shopping",
  " Call mom",
  " Study for a test",
  " Clean room",
  " Clean kitchen",
];

function addTasks(tasks = toDoList, newTask = "Clean Desktop") {
  tasks.push(newTask);
  console.log(toDoList);
}
function removeTask(tasks = toDoList, remove = 1) {
  cut = tasks.splice(remove, 1);
  console.log(cut);
}
function displayTasks(tasks = toDoList) {
  console.log(`Remaining stuff to do:${toDoList}`);
}

addTasks();
removeTask();
displayTasks();
