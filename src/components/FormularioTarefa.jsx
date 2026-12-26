import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { tarefasAtom } from '../atoms/tarefasAtom.js';

export default function FormularioTarefa() {
    const [texto, setTexto] = useState('');
    const setTarefas = useSetRecoilState(tarefasAtom);

    function adicionarTarefa(evento) {
        evento.preventDefault();

        const textoLimpo = texto.trim();
        if (textoLimpo === '') {
            return;
        }

        const novaTarefa = {
            id: crypto.randomUUID(),
            texto: textoLimpo,
            concluida: false,
        };

        setTarefas((tarefasAtuais) => [...tarefasAtuais, novaTarefa]);
        setTexto('');
    }

    return (
        <form className="formulario-tarefa" onSubmit={adicionarTarefa}>
            <label htmlFor="nova-tarefa">Nova tarefa</label>
            <div className="formulario-tarefa__campos">
                <input
                    id="nova-tarefa"
                    type="text"
                    value={texto}
                    onChange={(evento) => setTexto(evento.target.value)}
                    required
                />
                <button type="submit">Adicionar</button>
            </div>
        </form>
    );
}