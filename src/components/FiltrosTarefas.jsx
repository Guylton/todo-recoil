import { useRecoilState } from 'recoil';
import { filtroAtom } from '../atoms/filtroAtom.js';

const opcoesFiltro = [
    { valor: 'todas', rotulo: 'Todas' },
    { valor: 'concluidas', rotulo: 'Concluídas' },
    { valor: 'pendentes', rotulo: 'Pendentes' },
];

export default function FiltrosTarefas() {
    const [filtro, setFiltro] = useRecoilState(filtroAtom);

    return (
        <div className="filtros-tarefas" role="group" aria-label="Filtrar tarefas">
            {opcoesFiltro.map(({ valor, rotulo }) => (
                <button
                    key={valor}
                    type="button"
                    aria-pressed={filtro === valor}
                    onClick={() => setFiltro(valor)}
                >
                    {rotulo}
                </button>
            ))}
        </div>
    );
}