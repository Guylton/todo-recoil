import { useRecoilValue, useSetRecoilState } from 'recoil';
import { tarefasAtom } from '../atoms/tarefasAtom.js';
import { tarefasFiltradasSelector } from '../selectors/tarefasFiltradasSelector.js';

export default function ListaTarefas() {
    const tarefas = useRecoilValue(tarefasFiltradasSelector);
    const setTarefas = useSetRecoilState(tarefasAtom);

    function alternarConclusao(id) {
        setTarefas((tarefasAtuais) =>
            tarefasAtuais.map((tarefa) =>
                tarefa.id === id
                    ? { ...tarefa, concluida: !tarefa.concluida }
                    : tarefa
            )
        );
    }

    function removerTarefa(id) {
        setTarefas((tarefasAtuais) =>
            tarefasAtuais.filter((tarefa) => tarefa.id !== id)
        );
    }

    if (tarefas.length === 0) {
        return <p className="tarefas-vazias">Nenhuma tarefa nesta visão.</p>;
    }

    return (
        <ul className="lista-tarefas">
            {tarefas.map((tarefa) => (
                <li className="tarefa" key={tarefa.id}>
                    <label className="tarefa__rotulo">
                        <input
                            type="checkbox"
                            checked={tarefa.concluida}
                            onChange={() => alternarConclusao(tarefa.id)}
                        />
                        <span>{tarefa.texto}</span>
                    </label>
                    <button
                        className="tarefa__remover"
                        type="button"
                        onClick={() => removerTarefa(tarefa.id)}
                        aria-label={`Remover tarefa ${tarefa.texto}`}
                    >
                        Remover
                    </button>
                </li>
            ))}
        </ul>
    );
}