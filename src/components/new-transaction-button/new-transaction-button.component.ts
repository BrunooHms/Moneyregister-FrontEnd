import { Component } from '@angular/core';
import { ModalNewTransactionComponent } from '../modal-new-transaction/modal-new-transaction.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  standalone: false,
  selector: 'app-new-transaction-button',
  templateUrl: './new-transaction-button.component.html',
  styleUrl: './new-transaction-button.component.scss'
})
export class NewTransactionButtonComponent {
  constructor(private dialog: MatDialog) {}

openModal() {
  this.dialog.open(ModalNewTransactionComponent, {
    width: '30em'
  });
}
}
