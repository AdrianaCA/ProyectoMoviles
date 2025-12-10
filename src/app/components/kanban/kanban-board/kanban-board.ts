import { Component } from '@angular/core';
import { Tarea } from '../../../models/Tarea.models';
import {CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem} from '@angular/cdk/drag-drop';
import {DialogModule} from '@angular/cdk/dialog';
import { KanbanCard } from '../kanban-card/kanban-card';
import { MatDialog } from '@angular/material/dialog';
import { DialogAnadirTarea } from '../../dialog-anadir-tarea/dialog-anadir-tarea';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-kanban-board',
  imports: [DragDropModule, DialogModule, KanbanCard, MatIcon],
  templateUrl: './kanban-board.html',
  styleUrl: './kanban-board.css',
})
export class KanbanBoard {

  todo:Tarea[] = [];
  doing:Tarea[] = [];
  done:Tarea[] = [];

  constructor(private dialog: MatDialog) {}

  drop(event: CdkDragDrop<Tarea[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
  }

  anadirTarea() {
    const dialogRef = this.dialog.open(DialogAnadirTarea, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe((data) => {
      if (data) {
        const nuevaTarea: Tarea = {
          id: Date.now(),
          titulo: data.titulo,
          descripcion: data.descripcion
        };

        this.todo.push(nuevaTarea);
      }
    });
  }

  eliminarTarea(index:number, lista:number) {
    if(lista === 0) {
      this.todo = this.todo.filter(t => t.id !== index);
    } else if(lista === 1) {
      this.doing = this.doing.filter(t => t.id !== index);
    } else if(lista === 2) {
      this.done = this.done.filter(t => t.id !== index);
    }
  }

}
