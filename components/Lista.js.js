import Item from "./Item";

function Lista({ tarefas, setTarefas }) {
  return (
    <ul>
      {tarefas.map((tarefa, index) => (
        <Item
          key={index}
          tarefa={tarefa}
          index={index}
          tarefas={tarefas}
          setTarefas={setTarefas}
        />
      ))}
    </ul>
  );
}

export default Lista;