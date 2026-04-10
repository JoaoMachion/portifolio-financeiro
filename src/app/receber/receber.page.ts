import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss'],
})
export class ReceberPage {
  cliente: string = '';
  vencimento: string = '';
  pagamento: string = '';
  valor: number | null = null;

  listaRecebimentos: any[] = [];

  constructor() {}

  cadastrar() {
    if (this.cliente && this.vencimento && this.valor) {
      const novoRecebimento = {
        cliente: this.cliente,
        vencimento: this.vencimento,
        pagamento: this.pagamento,
        valor: this.valor
      };

      this.listaRecebimentos.unshift(novoRecebimento);
      this.limparFormulario();
    }
  }

  excluir(index: number) {
    this.listaRecebimentos.splice(index, 1);
  }

  limparFormulario() {
    this.cliente = '';
    this.vencimento = '';
    this.pagamento = '';
    this.valor = null;
  }
}
