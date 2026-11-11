let sayHi = function (name) {
  let greeting = "Hello";
  console.log(`${greeting} ${name}`);
};

// Not able to access because the variable was created locally withing a function
// console.log(greeting);

const toDoList = [
  "Urgent: Study",
  "Urgent: Clean room",
  "Clean kitchen",
  "Homework",
  "Clean Desktop",
];

function createTaskFilter() {
  const urgent = toDoList.filter((item) => item.includes("Urgent"));
  console.log(urgent);
}

function createTaskLogger(prefix) {
  return function (taskName) {
    console.log(`${prefix} ${taskName}`);
  };
}

const logUrgent = createTaskLogger("Urgent:");
console.log(logUrgent("Finish Project Report"));

const taskManager = {
  appName: "My Task Manager",
  displayAppName() {
    console.log(this.appName);
  },
};
