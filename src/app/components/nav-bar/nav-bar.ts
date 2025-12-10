import { Component } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import {MatMenuModule} from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { FormsModule } from '@angular/forms';
import { Evento, Tema } from '../../services/evento';

@Component({
  selector: 'app-nav-bar',
  imports: [FormsModule , CommonModule , RouterLink ,MatToolbarModule, MatIconModule, MatMenuModule, MatSlideToggleModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css'
})
export class NavBar {

  pi:string = "pi pi pi";

  temaActual: 'halloween' | 'navidad' | 'normal' = 'normal';

  constructor(private evento:Evento) {}

  cambiarTema(tema: 'halloween' | 'navidad' | 'normal') {
    if (this.temaActual === tema) {
      return; // evita desmarcar
    }

    this.temaActual = tema;
    this.evento.setTema(tema);
  }

}