
function changeText() {
  const p = document.getElementById("text");
  if (p.textContent === "Okeokeokeok") {
    p.textContent = "Lalalalalalala";
  } else {
    p.textContent = "Okeokeokeok";
  }
}


let colorIndex = 0;
const colors = ["lightgray", "lightblue", "lightpink", "lightgreen", "lavender"];

function changeColor() {
  const box = document.getElementById("box");
  colorIndex = (colorIndex + 1) % colors.length;
  box.style.backgroundColor = colors[colorIndex];
}

function changeFontSize() {
  const box = document.getElementById("box");
  const currentSize = window.getComputedStyle(box).fontSize;
  if (currentSize === "16px") {
    box.style.fontSize = "20px";
  } else if (currentSize === "20px") {
    box.style.fontSize = "24px";
  } else {
    box.style.fontSize = "16px"; 
  }
}


function addItem() {
  const list = document.getElementById("itemList");
  const newItem = document.createElement("li");
  const itemCount = list.children.length + 1;
  newItem.textContent = "Item " + itemCount;
  list.appendChild(newItem);
}

function removeItem() {
  const list = document.getElementById("itemList");
  if (list.lastElementChild) {
    list.removeChild(list.lastElementChild);
  }
}
