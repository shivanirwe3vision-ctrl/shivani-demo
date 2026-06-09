const API = "http://localhost:3000/tasks"

function loadTasks(){

fetch(API)
.then(res=>res.json())
.then(data=>{

let list = document.getElementById("taskList")

list.innerHTML=""

data.forEach(task=>{

let li = document.createElement("li")

li.innerHTML =
task.task +
" <button onclick='completeTask("+task.id+")'>✔</button>" +
" <button onclick='deleteTask("+task.id+")'>❌</button>"

list.appendChild(li)

})

})

}

function addTask(){

let task = document.getElementById("taskInput").value

fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({task})
})

.then(()=>loadTasks())

}

function completeTask(id){

fetch(API+"/"+id,{
method:"PUT"
})
.then(()=>loadTasks())

}

function deleteTask(id){

fetch(API+"/"+id,{
method:"DELETE"
})
.then(()=>loadTasks())

}

loadTasks()