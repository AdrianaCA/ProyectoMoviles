import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-matatopos',
  imports: [CommonModule],
  templateUrl: './matatopos.html',
  styleUrl: './matatopos.css',
})
export class Matatopos {

  topos:number[] = [0,0,0,0,1,0,0,0,0];

  numero:number = 0;

  matarTopo(index:number) {
    console.log(index);

    this.topos[index] = 0;

    let nuevaPosicion = Math.floor(Math.random() * 9);

    while(nuevaPosicion == index) {
      nuevaPosicion = Math.floor(Math.random() * 9);
    }

    this.topos[nuevaPosicion] = 1;

    this.numero++;
  }

  fallo() {
    console.log("Esto no es un topo");
  }

}
