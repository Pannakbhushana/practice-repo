const express = require("express");
const todoRouter = express.Router();
const TodoController = require("../controller/todo.controller");

todoRouter.get("/", TodoController.getTodo);
todoRouter.post("/add", TodoController.addTodo);
todoRouter.patch("/update/:id", TodoController.updateTodo);
todoRouter.delete("/delete/:id", TodoController.deleteTodo);



module.exports = {todoRouter}

