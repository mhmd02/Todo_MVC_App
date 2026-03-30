import { Router } from "express";
import {
  getAllTodosController,
  getTodoByIdController,
  LoadTodoById,
  updateTodo,
  addTodoController,
  removeTodo,
} from "../controllers/todoController.js";
const todoRouter = Router();

todoRouter.post("/", addTodoController);
todoRouter.get("/", getAllTodosController);
todoRouter.get("/:todoId", LoadTodoById, getTodoByIdController);
todoRouter.put("/:todoId", LoadTodoById, updateTodo);
todoRouter.delete("/:todoId", removeTodo);

// todoRouter.post("/");

export default todoRouter;
