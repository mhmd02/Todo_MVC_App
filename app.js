import express from "express";
import todoRouter from "./routers/todoRouter.js";
const app = express();

app.use(express.json());
app.use("/todos", todoRouter);

app.use((err, req, res, next) => {
  console.log("error: ", err);
  res.status(err.statusCode || 500).send(err.message);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }

  console.log("App is running!!");
});
