import { Component, Input, signal } from '@angular/core';
import { Tarea } from '../../../models/Tarea.models';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-kanban-card',
  imports: [MatExpansionModule, MatIconModule],
  templateUrl: './kanban-card.html',
  styleUrl: './kanban-card.css',
})
export class KanbanCard {

  @Input() t!: Tarea;

}
