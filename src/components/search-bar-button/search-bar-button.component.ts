import { Component } from '@angular/core';
import { TransactionService } from '../../app/services/transaction.service';

@Component({
  selector: 'app-search-bar-button',
  standalone: false,
  templateUrl: './search-bar-button.component.html',
  styleUrl: './search-bar-button.component.scss'
})
export class SearchBarButtonComponent {
    searchTerm: string = '';

    constructor(private transactionService: TransactionService) {}

    onSearch() {
      this.transactionService.apllyFilter(this.searchTerm);
    }
}
