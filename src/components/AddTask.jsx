import Input from "./Input";
import { useState } from "react";

function AddTask({ addTask }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <Input
        placeholder="Digite o título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <Input
        placeholder="Digite a descrição da tarefa"
        value={desc}
        onChange={(event) => setDesc(event.target.value)}
      />
      <button
        onClick={() => {
          if (!title.trim() || !desc.trim()) {
            return alert("Todos os atributos tem que estar preenchidos");
          } else {
            addTask(title, desc);
          }
        }}
        className="bg-slate-500 text-white
             px-4 py-2 rounded-md font-medium"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
