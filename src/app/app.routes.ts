import { Routes } from '@angular/router';
import { Contador } from './components/contador/contador';
import { Matatopos } from './components/matatopos/matatopos';
import { Carrera } from './components/carrera/carrera';
import { PasoParametros } from './components/paso-parametros/paso-parametros';
import { EyeCandy } from './components/eye-candy/eye-candy';
import { ListaPersonajes } from './components/lista/lista-personajes/lista-personajes';
import { FormularioRegistro } from './components/formulario-registro/formulario-registro';
import { FormularioHalloween } from './components/formulario-halloween/formulario-halloween';
import { KanbanBoard } from './components/kanban/kanban-board/kanban-board';

export const routes: Routes = [
    { path: 'components/contador', component:Contador },
    { path: 'components/matatopos', component: Matatopos },
    { path: 'components/carrera', component: Carrera },
    { path: 'paso-parametros/:num', component: PasoParametros },
    { path: 'components/eye-candy', component: EyeCandy },
    { path: 'components/lista/lista-personajes', component: ListaPersonajes },
    { path: 'components/formulario-registro', component: FormularioRegistro },
    { path: 'components/formulario-halloween', component: FormularioHalloween },
    { path: 'components/kanban/kanban-board', component: KanbanBoard }
];
