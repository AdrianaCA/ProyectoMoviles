import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-dialog-anadir-tarea',
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './dialog-anadir-tarea.html',
  styleUrl: './dialog-anadir-tarea.css',
})
export class DialogAnadirTarea {
  
  titulo: string = "";
  descripcion: string = "";

  constructor(private dialogRef: MatDialogRef<DialogAnadirTarea>) {}

  guardar() {
    if (this.titulo.trim().length === 0) return;

    this.dialogRef.close({
      titulo: this.titulo,
      descripcion: this.descripcion
    });
  }

  cancelar() {
    this.dialogRef.close(null);
  }

}
