document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById('taskinput');
    const addTaskBtn = document.getElementById("addtaskbtn");
    const deleteTaskBtn = document.getElementById("deletetaskBtn");
    const taskList = document.getElementById('tasklist');

    console.log(taskInput, addTaskBtn, deleteTaskBtn, taskList);

    // Add Task button
    addTaskBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (taskText === "") return;

        const li = document.createElement("li");
        li.textContent = taskText;

        // Edit  task Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => {
            const currentText = li.firstChild.textContent;
            const newText = prompt("Edit task:", currentText);
            if (newText !== null && newText.trim() !== "") {
                li.firstChild.textContent = newText.trim() + " ";
            }
        });

        // Delete task Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            li.remove();
        });

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        taskInput.value = ""; // clear input
    });

    // Enter key functionality
    taskInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            addTaskBtn.click();
        }
    });
});

// STYLING
const style = document.createElement("style");
style.textContent = `
  body {
    font-family: Arial, sans-serif;
    background: #0f0f0f; /* Dark background */
    color: #e0e0e0;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 0;
    padding: 20px;
  }

  h1 {
    color: #e0e0e0;
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 20px;
  }

  #taskinput {
    padding: 10px;
    width: 250px;
    border: 2px solid white;
    border-radius: 30px;
    background: transparent;
    color: white;
    outline: none;
    text-align: center;
    font-size: 16px;
  }

  #taskinput::placeholder {
    color: #aaa;
  }

  button {
    padding: 10px 20px;
    margin-left: 5px;
    border: 2px solid white;
    background: transparent;
    color: white;
    cursor: pointer;
    border-radius: 30px;
    font-size: 14px;
    transition: all 0.3s ease;
  }

  button:hover {
    background: white;
    color: black;
  }

  #tasklist {
    list-style-type: none;
    padding: 0;
    width: 300px;
    margin-top: 20px;
  }

  #tasklist li {
    background: transparent;
    padding: 10px;
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
   
    border-radius: 0; 
  }
`;
document.head.appendChild(style);

