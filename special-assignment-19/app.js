// Creates a toDoList array
const toDoList = [
  "Grocery shopping",
  "Study for JS exam",
  "Call mom",
  "Get dressed",
  "Do something",
];

// as long as i is less than the length of the todolist array, then print out i and the following item
for (let i = 0; i < toDoList.length; i++) {
  console.log(`Task ${i + 1}: ${toDoList[i]}`);
}

// checks if any of the things in the array include js
for (list of toDoList) {
  if (list.includes("JS")) {
    break;
  }
}
console.log("Urgent task found: Study for JS exam");

// checks how many tasks are left then deletes the last thing in the array before showing what was deleted and how many tasks are left
let tasksLeft = toDoList.length;
while (tasksLeft > 0) {
  let popped = toDoList.pop();
  tasksLeft--;
  console.log(`Completed: ${popped}. Tasks Left: ${tasksLeft}`);
}
