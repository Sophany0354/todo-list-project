const input = document.getElementById("input-box");
const List = document.getElementById("List");

let idCounter = 1;

function addTask() {

  if (input.value === '') {
    alert("Enter your Tasks here.");
    return;
  }

  let li = document.createElement("li");
  li.id = "todo-" + idCounter;

  li.innerHTML = input.value + 
    ' <span class="close">\u00d7</span>';

 
  li.addEventListener("click", function(e) {
    if (e.target.tagName !== "SPAN") {
      li.classList.toggle("checked");
    }
  });


  li.querySelector(".close").addEventListener("click", function(e) {
    e.stopPropagation();
    li.remove();
  });

  List.appendChild(li);

  idCounter++;
  input.value = "";
}


function removeTaskById() {

  const id = prompt("Enter Todo-List order to remove:");

  const li = document.getElementById("todo-" + id);

  if (li) {
    li.remove();
  } else {
    alert("Task not found!");
  }
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
