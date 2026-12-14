const userEmail = document.getElementById("email");
const userPass = document.getElementById("userPass");
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const characters = /[^a-zA-Z0-9]/;
  if (userPass.value.length < 8) {
    console.log("Password needs to be at least 8 characters");
    if (!/[0-9]/.test(userPass.value)) {
      console.log("Password needs a number");
      if (!characters.test(userPass.value)) {
        console.log("Password needs a special character");
      }
    }
  } else if (!/[0-9]/.test(userPass.value)) {
    console.log("Password needs a number");
    if (!characters.test(userPass.value)) {
      console.log("Password needs a special character");
    }
  } else if (!characters.test(userPass.value)) {
    console.log("Password needs a special character");
  } else {
    console.log("Good Password");
  }

  if (!userEmail.value.includes("@")) {
    console.log("Not Valid Email");
  } else if (!userEmail.value.includes(".")) {
    console.log("Not Valid Email");
  } else {
    console.log("Valid Email");
  }
});
