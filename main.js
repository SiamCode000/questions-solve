// q-1: comparison symbols-
// == , === , < , > , != ,!==

// q-2:
let a = "5";
console.log(5 == a); // returns true

// q-3:
let b = "5";
console.log(b === 5); // returns false

// q-4:
console.log(true && false); // returns false

// q-5:
console.log(false || true); //  returns true

// q-6:
const pizza = 1233;
const drinks = 255;
var payment = 1500;

let sum = payment - (pizza + drinks);
console.log(sum); // back pabo 12taka

// q-7:
var passenger_age = 62;
var ticket = 455;

if (passenger_age <= 12){
  console.log("Ticket free");
}
else if ((passenger_age >= 62)){
  var nticket =  ticket* 0.5;
  console.log("Your ticket price is",nticket);
}
else{
    console.log("ticket price is", ticket, "taka");
}

// q-8:
var isBCS = true;
var monthlyIncome = 20000;  
var hasDhakaFlat = false; 

if (isBCS === true || (monthlyIncome >= 20000 && hasDhakaFlat === true)) {
    console.log("Meye biye korbe");
} 
else {
    console.log("Meye biye korbe na");
}