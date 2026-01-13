"use strict";

function addTask(){
    const input = document.getElementById("taskInput");  
    const taskText = input.value.trim();

    if(input.value === "")return

    const li = document.createElement("li");
    li.innerHTML = `
    <span onclick="completeTask(this)">${taskText}</span>
    <div class="task-buttons">
        <button onclick="deleteTask()">Delete</button>
        </div>
    `;
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
function deleteTask(){}
function completeTask(span){
    span.classList.toggle("task-complete")
}
function editTask(){}