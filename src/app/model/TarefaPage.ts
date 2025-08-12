import { Tarefa } from "./Tarefa";

export interface TarefaPage {
    tarefas: Tarefa[];
    totalElements: number;
    totalPages:number;
}
