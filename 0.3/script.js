
function boxOver() {
  document.getElementById("box").style.background = "DarkBlue";
}

function boxOut() {
  document.getElementById("box").style.background = "lightgray";
}

function showValue() {
  let value = document.getElementById("inputText").value;
  document.getElementById("result").textContent = "You typed: " + value;
}


function checkForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let error = document.getElementById("error");

  if (!name || !email || !password) {
    error.textContent = "Please fill in all fields!";
    return false;
  }

  error.textContent = "";
  alert("Form submitted!");
  return true;
}
