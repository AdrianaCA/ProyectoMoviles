import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Tema = 'normal' | 'halloween' | 'navidad';

@Injectable({
  providedIn: 'root',
})
export class Evento {

  private temaSubject = new BehaviorSubject<Tema>('normal');
  tema$ = this.temaSubject.asObservable();

  setTema(tema: Tema) {
    this.temaSubject.next(tema);
  }
  
}
