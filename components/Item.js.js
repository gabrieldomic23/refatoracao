function Item({ tarefa, index, tarefas, setTarefas }) {
  const remover = () => {
    const nova = tarefas.filter((_, i) => i !== index);
    setTarefas(nova);
  };

  const concluir = () => {
    const nova = [...tarefas];
    nova[index].concluida = !nova[index].concluida;
    setTarefas(nova);
  };

  return (
    <li>
      <span onClick={concluir}>
        {tarefa.texto}
      </span>
      <button onClick={remover}>X</button>
    </li>
  );
}

export default Item;