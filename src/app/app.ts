import { Component, OnInit, Renderer2, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from "./components/nav-bar/nav-bar";
import { Evento } from './services/evento';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('ProyectoMoviles');

  constructor(private evento:Evento, private renderer:Renderer2) {}

  ngOnInit(): void {
    this.evento.tema$.subscribe(tema => {
      this.renderer.removeClass(document.body, 'tema-halloween');
      this.renderer.removeClass(document.body, 'tema-navidad');
      this.renderer.removeClass(document.body, 'tema-normal');

      this.renderer.addClass(document.body, 'tema-' + tema);

      console.log("Tema cambiado:", tema);
    });
  }

}
