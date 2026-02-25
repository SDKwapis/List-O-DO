const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000
app.use(express.json());

let todos = [];
let nextId = 1;

app.get("/", (req, res) => {
res.type("html").send(`
<h1>List-O-Do</h1>
<p>This is a temporary main page</p>
<p>I'll render a to-do list soon</p>
`);
});

app.post("/api/echo", (req, res) => {
  res.json({ youSent: req.body});
});

app.post("/api/todos", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title)
    return res.status(400).json({ error: "title is required"});
    const todo = { id: nextId++, title, completed: false};
    todos.push(todo);
  res.status(201).json(todo);
});

app.get("/api/todos", (req, res) => {
  res.json(todos);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
