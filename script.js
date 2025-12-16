const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

function addTask() {

  if (input.value.trim() === "") {
    alert("Write a task first");
    return;
  }

  const li = document.createElement("li");
 
  const span = document.createElement("span");
  span.textContent = input.value;
 
  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.className = "done";
  doneBtn.onclick = function () {
    span.classList.toggle("done-text");
  };
 
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete";
  deleteBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);

  list.appendChild(li);

  input.value = "";
}