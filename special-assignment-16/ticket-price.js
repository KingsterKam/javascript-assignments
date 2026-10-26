const age = 20;
const isStudent = true;
const showtimeHour = 14;
let ticketPrice;

if (age >= 65) {
  ticketPrice = "$8.50";
} else if (age < 13) {
  ticketPrice = "$10.00";
} else if (showtimeHour < 17 && age >= 13) {
  ticketPrice = "$11.00";
} else if ((isStudent = true)) {
  ticketPrice = "$12.50";
} else {
  ticketPrice = "$15.00";
}

if (!isStudent) {
  console.log(
    "If you are a student between the age of 13 and 65, you can get a $2.50 discount.",
  );
}

console.log("Your ticket price is: " + ticketPrice);
