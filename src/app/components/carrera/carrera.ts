import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-carrera',
  imports: [CommonModule],
  templateUrl: './carrera.html',
  styleUrl: './carrera.css',
})
export class Carrera {

  movChibi1 = {transform: 'translateX(100px)'};
  movChibi2 = {transform: 'translateX(100px)'};
  movChibi3 = {transform: 'translateX(100px)'};
  movChibi4 = {transform: 'translateX(100px)'};
  movChibi5 = {transform: 'translateX(100px)'};

  posX:number = 0;
  posY:number = 0;

  moverse1() {
    this.posX += Math.floor(Math.random() * 50) - 25;
    this.posY += Math.floor(Math.random() * 50) - 25;

    this.movChibi1 = { transform: 'translateX('+this.posX+'px) translateY('+this.posY+'px)'};
  }

  moverse2() {
    this.posX += Math.floor(Math.random() * 50) - 25;
    this.posY += Math.floor(Math.random() * 50) - 25;

    this.movChibi2 = { transform: 'translateX('+this.posX+'px) translateY('+this.posY+'px)'};
  }

  moverse3() {
    this.posX += Math.floor(Math.random() * 50) - 25;
    this.posY += Math.floor(Math.random() * 50) - 25;

    this.movChibi3 = { transform: 'translateX('+this.posX+'px) translateY('+this.posY+'px)'};
  }

  moverse4() {
    this.posX += Math.floor(Math.random() * 50) - 25;
    this.posY += Math.floor(Math.random() * 50) - 25;

    this.movChibi4 = { transform: 'translateX('+this.posX+'px) translateY('+this.posY+'px)'};
  }

  moverse5() {
    this.posX += Math.floor(Math.random() * 50) - 25;
    this.posY += Math.floor(Math.random() * 50) - 25;

    this.movChibi5 = { transform: 'translateX('+this.posX+'px) translateY('+this.posY+'px)'};
  }

}
