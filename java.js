
function myFunction() {
  document.getElementById("demo").innerHTML = "Have a nice day:)";
}
function baggrund() {
  document.body.style.backgroundColor = "lavender";
}
function skjul() {
 if (document.getElementById("gemt").style.display == "none") 
   {
   document.getElementById("gemt").style.display = "block";
   }  else {
    document.getElementById("gemt").style.display = "none";
     }
}
const buttonA = document.querySelector("#button_A");
const headingA = document.querySelector("plus");

let count = 1;

buttonA.onclick = () => {
  buttonA.textContent = "Plus";
  plus.textContent = `${count}` ;
  count += 1;
};
minusknap.onclick = () => {
  minusknap.textContent = "Minus";
  plus.textContent = `${count}`;
  count -= 1;
};

const input = document.querySelector("input");
const log = document.getElementById("values");

input.addEventListener("input", updateValue);

function updateValue(e) {
 log.textContent = e.target.value.length;
}



