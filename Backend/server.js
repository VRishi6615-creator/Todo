const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static(__dirname + "/../Frontend"));
const { v4: uuidv4 } = require("uuid");
const port = 1111;

let todos = [
    {id : uuidv4(), task : "Learn express", done : false},
    {id : uuidv4(), task : "Create REST APIs", done : false},
];

app.get("/",(req,res) => {
    res.send("Server is working");
});

app.get("/todos",(req,res) => {
    res.json(todos);
});

app.get("/todos/tasks",(req,res) => {
    res.json(todos.map((todo) => todo.task));
});

app.get("/todos/tasks/:task",(req,res) => {
    const task = req.params.task.toLowerCase();
    const todo = todos.find((t) => t.task.toLowerCase() === task);
    if(!todo){
        return res.status(404).json("task not found");
    }
    res.json(todo);
});

app.get("/todos/:id",(req,res) => {
    const id = req.params.id;
    const todo = todos.find((t) => t.id === id);
    if(!todo){
        return res.status(404).json("Todo not found");
    }
    res.json(todo);
});

app.post("/todos",(req,res) => {
    if (!req.body || !req.body.task) {
        return res.status(400).json("Task is required");
    }
    const newTodo = {
        id : uuidv4(),
        task : req.body.task,
        done : false,
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.delete("/todos/:id",(req,res) => {
    const id = req.params.id;
    const index = todos.findIndex((t) => t.id === id);
    if(index == -1){
        return res.status(404).json("Todo not found");
    }
    todos.splice(index,1);
    res.json("Todo deleted");
});

app.put("/todos/:id",(req,res) => {
    const id = req.params.id;
    if (!req.body || !req.body.task) {
        return res.status(400).json("Task is required");
    }
    const todo = todos.find((t) => t.id === id);
    if(!todo){
        return res.status(404).json("Todo not found");
    }
    todo.task = req.body.task;
    res.json(todo);
});

app.patch("/todos/:id/done",(req,res) => {
    const todo = todos.find((t) => t.id === req.params.id);
    if(!todo){
        return res.status(404).json("Todo not found");
    }
    if(todo.done == true){
        return res.json("Todo work already completed");
    }
    todo.done = true;
    res.json("Todo completed");
});

app.listen(port, () => {
    console.log("port is listening");
});

