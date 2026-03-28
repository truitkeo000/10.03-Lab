document.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded() {
  const addButton = document.getElementById("add-btn");
  const textbox = document.getElementById("task");

  addButton.addEventListener("click", addBtnClick);

  textbox.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
      addBtnClick();
    }
  });

  const doneButtons = document.querySelectorAll(".done-btn");
  for (let i = 0; i < doneButtons.length; i++) {
    doneButtons[i].addEventListener("click", removeTask);
  }
}

function addBtnClick() {
  const textbox = document.getElementById("task");
  const newTask = textbox.value.trim();

  if (newTask !== "") {
    addTask(newTask);
    textbox.value = "";
    textbox.focus();
  }
}

function addTask(taskText) {
  const li = document.createElement("li");
  li.innerHTML = `<span class="task-text">${taskText}</span><button class="done-btn">&#10006;</button>`;

  const list = document.querySelector("ol");
  list.appendChild(li);

  const doneButtons = document.querySelectorAll(".done-btn");
  const lastDoneButton = doneButtons[doneButtons.length - 1];
  lastDoneButton.addEventListener("click", removeTask);
}

function removeTask(event) {
  const li = event.target.parentNode;
  const list = li.parentNode;
  list.removeChild(li);
}