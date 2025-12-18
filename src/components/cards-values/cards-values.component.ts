import { Component, Input, OnInit } from '@angular/core';
import { TransactionService } from '../../app/services/transaction.service';

@Component({
  standalone: false,
  selector: 'app-cards-values',
  templateUrl: './cards-values.component.html',
  styleUrl: './cards-values.component.scss'
})
export class CardsValuesComponent implements OnInit{
    @Input() titulo!: string;
    @Input() cor!: String;
    @Input() icon!: string

    valor: number = 0;

    constructor(private transactionService: TransactionService) {}

    ngOnInit(): void {
      this.valueCalculation();

      this.transactionService.transactions$.subscribe(() => {
        this.valueCalculation();
      })
      
    }

    valueCalculation() {
        const totals = this.transactionService.getTotals();

        if(this.titulo === 'Entrada') {
          this.valor = totals.entrada
        }

        else if (this.titulo === 'Saída') {
          this.valor = totals.saida
        }

        else if (this.titulo === 'Total') {
          this.valor = totals.total;
        }
    }
}
