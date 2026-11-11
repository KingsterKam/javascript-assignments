const toDoList = [
  "Grocery shopping",
  "Urgent: Finish report",
  "Call mom",
  "Urgent: Study",
  "Clean Room",
];

toDoList.forEach(function (task, index) {
  console.log(`Task ${index}: ${task}`);
});

const urgentTasks = toDoList.filter((task) => task.includes("Urgent"));
console.log(urgentTasks);

const formattedTasks = toDoList.map((task) => {
  return `Task: ` + task;
});

console.log(formattedTasks);
