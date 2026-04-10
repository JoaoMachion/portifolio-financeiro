import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.page.html',
  styleUrls: ['./pagar.page.scss'],
  standalone: false // Resolve o erro de compilação
})
export class PagarPage implements OnInit {

  // Variáveis para o formulário (ligadas ao [(ngModel)] do HTML)
  fornecedor: string = '';
  vencimento: string = '';
  pagamento: string = '';
  valor: number | null = null;

  // Array para a lista de contas
  listaPagamentos: any[] = [];

  constructor() { }

  ngOnInit() {}

  // Função chamada pelo botão (click)
  cadastrar() {
    if (this.fornecedor && this.vencimento && this.valor) {
      const novoPagamento = {
        fornecedor: this.fornecedor,
        vencimento: this.vencimento,
        pagamento: this.pagamento,
        valor: this.valor
      };

      this.listaPagamentos.unshift(novoPagamento);
      this.limparFormulario();
    }
  }

  excluir(index: number) {
    this.listaPagamentos.splice(index, 1);
  }

  limparFormulario() {
    this.fornecedor = '';
    this.vencimento = '';
    this.pagamento = '';
    this.valor = null;
  }
}
