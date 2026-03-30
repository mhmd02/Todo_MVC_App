const todos = [
  //   {
  //     id: "1",
  //     todo: "Do something nice for someone you care about",
  //     completed: false,
  //     userId: 152,
  //   },
];

export async function getTodoById(todoId) {
  return todos.find((todo) => todo.id === todoId);
}

export async function getAllTodos() {
  return todos;
}

export async function addTodo(title) {
  const newTodo = {
    id: String(todos.length + 1),
    todo: title,
    completed: false,
    userId: 152,
  };
  todos.push(newTodo);
  return newTodo;
}

export async function deleteTodo(todoId) {
  const index = todos.findIndex((todo) => todo.id === todoId);
  if (index !== -1) {
    const deleted = todos.splice(index, 1);
    return deleted[0];
  }
  return null;
}
