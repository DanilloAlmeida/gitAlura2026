import { Component, Input, OnInit } from '@angular/core';
import { Pensamento } from './pensamento';

@Component({
  selector: 'app-pensamento',
  templateUrl: './pensamento.component.html',
  styleUrls: ['./pensamento.component.css']
})
export class PensamentoComponent implements OnInit {

  @Input()
  pensamento: Pensamento = {
    // será que posso comentar?
    id: 0,
    conteudo: 'I love Angular - Sera que esse vai aparecer?',
    autoria: 'Nayane',
    modelo: 'modelo3',
    favorito: false
  };

  constructor() { }

  ngOnInit(): void {
  }

  larguraPensamento(): string {
    if (this.pensamento.conteudo.length >= 256) {
      return 'pensamento-g';
    } else {
      return 'pensamento-p';
    }
  }

  mudarIconeFavorito(): string {
    if (this.pensamento.favorito) {
      return 'ativo';
    } else {
      return 'inativo';
    }
  }
}
