const express = require("express")
const mysql = require("mysql")
const bodyParser = require("body-parser")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(bodyParser.json())

const db = mysql.createConnection({
host:"localhost",
user:"root",
password:"",
database:"user_system1"
})

db.connect(err=>{
if(err) throw err
console.log("Database Connected")
})

app.get("/",(req,res)=>{
res.send("Server Working")
})

/* GET TASKS */

app.get("/tasks",(req,res)=>{
db.query("SELECT * FROM tasks",(err,result)=>{
if(err) throw err
res.json(result)
})
})

/* ADD TASK */

app.post("/tasks",(req,res)=>{

const {task} = req.body

db.query("INSERT INTO tasks(task) VALUES(?)",[task],(err,result)=>{
if(err) throw err
res.send("Task Added")
})

})

/* COMPLETE TASK */

app.put("/tasks/:id",(req,res)=>{

const id = req.params.id

db.query("UPDATE tasks SET completed = NOT completed WHERE id=?",[id],(err,result)=>{
if(err) throw err
res.send("Task Updated")
})

})

/* DELETE TASK */

app.delete("/tasks/:id",(req,res)=>{

const id = req.params.id

db.query("DELETE FROM tasks WHERE id=?",[id],(err,result)=>{
if(err) throw err
res.send("Task Deleted")
})

})

app.listen(3000,()=>{
console.log("Server running on port 3000")
})