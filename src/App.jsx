import FiltrosTarefas from './components/FiltrosTarefas.jsx';
import FormularioTarefa from './components/FormularioTarefa.jsx';
import ListaTarefas from './components/ListaTarefas.jsx';

export default function App() {
    return (
        <main className="todo">
            <h1>Lista de tarefas</h1>
            <FormularioTarefa />
            <FiltrosTarefas />
            <ListaTarefas />
        </main>
    );
}