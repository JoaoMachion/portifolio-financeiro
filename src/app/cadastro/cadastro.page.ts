import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: false // <-- Isso resolve o erro NG6008 que vimos antes
})
export class CadastroPage implements OnInit {

  // 1. Variáveis que o HTML está procurando (isso tira o vermelho do ngModel)
  nome: string = '';
  tipo: string = '';
  endereco: string = '';

  // 2. O array para a lista (isso tira o vermelho do *ngFor)
  listaCadastros: any[] = [];

  constructor() { }

  ngOnInit() {
  }

  // 3. A função de cadastrar (isso tira o vermelho do (click))
  cadastrar() {
    if (this.nome && this.tipo && this.endereco) {
      const novo = {
        nome: this.nome,
        tipo: this.tipo,
        endereco: this.endereco
      };
      this.listaCadastros.unshift(novo); // Adiciona no início
      this.limparFormulario();
    }
  }

  // 4. A função de excluir
  excluir(index: number) {
    this.listaCadastros.splice(index, 1);
  }

  limparFormulario() {
    this.nome = '';
    this.tipo = '';
    this.endereco = '';
  }

}
