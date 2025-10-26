import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let tarefas = [];

app.post("/tarefas", (req, res) => {
  const { action, task, id } = req.body;

  if (action === "create" && task) {
    tarefas.push(task);
    console.log("Tarefa criada:", task.title);
    return res.json({ message: "Tarefa criada com sucesso!" });
  }

  if (action === "update" && task) {
    const index = tarefas.findIndex(t => t.id === task.id);
    if (index !== -1) {
      tarefas[index] = task;
      console.log("Tarefa atualizada:", task.title);
      return res.json({ message: "Tarefa atualizada com sucesso!" });
    }
  }

  if (action === "delete" && id) {
    tarefas = tarefas.filter(t => t.id !== id);
    console.log("Tarefa deletada:", id);
    return res.json({ message: "Tarefa deletada com sucesso!" });
  }

  res.status(400).json({ error: "Requisição inválida" });
});

app.listen(3000, () => console.log("✅ Servidor rodando em http://localhost:3000"));
