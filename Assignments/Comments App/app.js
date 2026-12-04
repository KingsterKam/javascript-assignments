document.addEventListener("DOMContentLoaded", () => {
  // Your code for the project will go here
  const form = document.querySelector("form");
  const name = document.querySelector("#name");
  const message = document.querySelector("#message");
  const comments = document.querySelector("#comments");
  const noComments = document.querySelector("#noCommentsMessage");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    // Logic for handling the submission goes here
    let msgValue = message.value;
    if (msgValue.trim() === "") {
      alert("Please enter your message!");
      console.log("wrong");
      return;
    } else {
      let newDiv = document.createElement("div");
      newDiv.append(`${name.value}: ${message.value}`);
      comments.appendChild(newDiv);
      console.log("right");
    }
    name.value = "";
    message.value = "";
    if (noComments) {
      noComments.style.display = "none";
    }
    console.log("should reach");
  });
});
