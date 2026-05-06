import { useState } from "react";

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState("");

  const adicionar = (e) => {
    e.preventDefault();
    if (texto.trim() === "") return;

    setTarefas([
      ...tarefas,
      { texto: texto, concluida: false }
    ]);

    setTexto("");
  };

  const remover = (index) => {
    const novaLista = tarefas.filter((_, i) => i !== index);
    setTarefas(novaLista);
  };

  const concluir = (index) => {
    const novaLista = [...tarefas];
    novaLista[index].concluida = !novaLista[index].concluida;
    setTarefas(novaLista);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Lista de Tarefas</h1>

      <form onSubmit={adicionar}>
        <input
          type="text"
          placeholder="Digite uma tarefa"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul style={{ marginTop: "20px" }}>
        {tarefas.map((tarefa, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <span
              onClick={() => concluir(index)}
              style={{
                textDecoration: tarefa.concluida ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px"
              }}
            >
              {tarefa.texto}
            </span>

            <button onClick={() => remover(index)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;