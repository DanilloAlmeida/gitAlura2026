import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-pensamento',
  templateUrl: './pensamento.component.html',
  styleUrls: ['./pensamento.component.css']
})
export class PensamentoComponent implements OnInit {

  @Input()
  pensamento = {
    // será que posso comentar?
    conteudo: 'I love Angular - Sera que esse vai aparecer?',
    autoria: 'Nayane',
    modelo: 'modelo3'
  };

  constructor() { }

  ngOnInit(): void {
  }

}
