const body = document.querySelector("body");
const checkbox = document.querySelector(".input");

checkbox.checked = JSON.parse(localStorage.getItem("background"));

function updateBackground() {
  if (checkbox.checked) {
    body.style.background = "black";
  } else {
    body.style.background = "white";
  }
}

checkbox.addEventListener("click", (e) => {
  updateBackground();
  updateMode();
});

function updateMode() {
  localStorage.setItem("background", JSON.stringify(checkbox.checked));
}

updateBackground();
