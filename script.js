document.getElementById("addTaskBtn").addEventListener("click", function() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Buat elemen task baru
  const li = document.createElement("li");
  li.className = "task";

  const span = document.createElement("span");
  span.textContent = taskText;

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.className = "completeBtn";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "deleteBtn";

  // Event complete button
  completeBtn.addEventListener("click", function() {
    li.classList.toggle("completed");
  });

  // Event delete button
  deleteBtn.addEventListener("click", function() {
    li.remove();
  });

  // Gabungkan semua ke dalam list
  li.appendChild(span);
  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);

  // Kosongkan input
  taskInput.value = "";
});
