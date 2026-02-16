import { useEffect, useState } from "react";
import "../Home/style.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

function Tarefas() {
  type tarefaObjeto = {
    texto: string;
    checked: boolean;
    data: Date;
  };

  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState<tarefaObjeto[]>(() => {
    return JSON.parse(localStorage.getItem("tarefas") || "[]");
  });
  const [editandoIndex, setEditandoIndex] = useState<number | null>(null);
  const [novoTexto, setNovoTexto] = useState("");

  /*Salvar no Storage toda vez que os dados mudarem*/
  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  /*adicionar nova tarefa*/
  const adicionarTarefa = () => {
    if (tarefa.trim() === "") return;
    setTarefas([
      ...tarefas,
      { texto: tarefa, checked: false, data: new Date() },
    ]);
    setTarefa("");
  };

  const iniciarEdicao = (index: number) => {
    setEditandoIndex(index);
    setNovoTexto(tarefas[index].texto);
  };

  const salvarEdicao = () => {
    if (editandoIndex === null || novoTexto.trim() === "") return;

    const novasTarefas = [...tarefas];
    novasTarefas[editandoIndex].texto = novoTexto;
    setTarefas(novasTarefas);

    setEditandoIndex(null); // Sai do modo de edição
    setNovoTexto(""); // Limpa o campo de texto
  };

  /*Remover tarefas*/
  const removerTarefa = (index: number) => {
    const novasTarefas = [...tarefas];
    novasTarefas.splice(index, 1);
    setTarefas(novasTarefas);
  };

  const alternarCheck = (index: number) => {
    const novasTarefas = [...tarefas];
    novasTarefas[index].checked = !novasTarefas[index].checked;
    setTarefas(novasTarefas);
  };

  return (
    <div className="area-tarefas">
      <div className="area-novaTarefa">
        <button className="botaoCriar" onClick={adicionarTarefa}>
          <FontAwesomeIcon icon={faPlus} />
        </button>
        <input
          className="inputTarefa"
          type="text"
          placeholder="Nova tarefa"
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
        />
      </div>
      <ul className="lista-tarefas">
        {tarefas.map((t, i) => (
          <li className="tarefa" key={i}>
            <div className="checkEtexto">
              <div className="area-botaoCheck" onClick={() => alternarCheck(i)}>
                {t.checked ? (
                  <FontAwesomeIcon icon={faCheck} className="iconeCheck" />
                ) : (
                  <div className="circuloVazio" />
                )}
              </div>

              {editandoIndex === i ? (
                <input
                  className="inputTarefa"
                  type="text"
                  value={novoTexto}
                  onChange={(e) => setNovoTexto(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") salvarEdicao();
                  }}
                />
              ) : (
                <span className="textoTarefa" onClick={() => iniciarEdicao(i)}>
                  {t.texto}
                </span>
              )}
            </div>
            <button className="botaoX" onClick={() => removerTarefa(i)}>
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tarefas;
