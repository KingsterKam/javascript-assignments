const addInput = document.getElementById("add");
const removeInput = document.getElementById("remove");
const markInput = document.getElementById("marked");
const added = document.getElementById("addTodo");
const deleted = document.getElementById("deleteTodo");
const marked = document.getElementById("markTodo");
const list = document.querySelector("ol");
const listChildren = document.querySelectorAll("li");

let todoList = [];

added.addEventListener("click", function (e) {
  e.preventDefault();
  const li = document.createElement("li");
  todoList.push(addInput.value);
  li.append(addInput.value);
  list.append(li);
  addInput.value = "";
});
deleted.addEventListener("click", function (e) {
  e.preventDefault();
  todoList.splice(removeInput.value - 1, 1);
  list.children[removeInput.value - 1].remove();
  removeInput.value = "";
});
marked.addEventListener("click", function (e) {
  e.preventDefault();
  list.children[markInput.value - 1].classList.add("marked");
  markInput.value = "";
});
