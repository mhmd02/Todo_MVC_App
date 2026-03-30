import { getTodoById, getAllTodos, addTodo, deleteTodo } from "../moocDB.js";

import NotFoundError from "../errors/TodoNotFoundError.js";

export const addTodoController = async (req, res, next) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).send("No title was typed!!");
    }
    const newTodo = await addTodo(title);

    res.status(201).json(newTodo);
  } catch (err) {
    next(err);
  }
};

export const getAllTodosController = async (req, res) => {
  try {
    const todos = await getAllTodos();
    console.log("All Todos");
    res.json(todos);
  } catch (error) {
    res.status(500).send("Server error", error);
  }
};

export const LoadTodoById = async (req, res, next) => {
  try {
    const { todoId } = req.params;

    const todoResult = await getTodoById(todoId);

    console.log("Todo Params: ", todoId);
    console.log("Todo Result: ", todoResult);
    if (!todoResult) {
      return next(new NotFoundError("Their is no todo for this ID"));
    }

    req.data = todoResult;
    next();
  } catch (err) {
    next(err);
  }
};

export const updateTodo = (req, res) => {
  console.log("Todo body: ", req.body);

  const { task, completed } = req.body;

  console.log("new Todo: ", task);
  console.log("status: ", completed);

  req.data.todo = task || "";
  req.data.completed = completed || "";
  res.json({ message: "Updated", updatedTodo: req.data });
};

export const getTodoByIdController = async (req, res) => {
  res.json(req.data);
};

export const removeTodo = async (req, res, next) => {
  try {
    const { todoId } = req.params;

    const deletedTodo = await deleteTodo(todoId);

    if (!deletedTodo) {
      return next(new NotFoundError("Their is no todo for this ID"));
    }

    res
      .status(200)
      .json({
        message: `the todo with ID: ${todoId} was deleted`,
        deletedItem: deletedTodo,
      });
  } catch (err) {
    next(err);
  }
};
