import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ITransaction } from '../../app/models/transaction.models';
import { TransactionService } from '../../app/services/transaction.service';

@Component({
  selector: 'app-modal-new-transaction',
  standalone: false,
  templateUrl: './modal-new-transaction.component.html',
  styleUrl: './modal-new-transaction.component.scss'
})
export class ModalNewTransactionComponent implements OnInit{

  isEditing = false; 
  description = '';
  price: number | null = null;
  category = '';
  date: string = '';
  type: 'entrada' | 'saida' = 'entrada'
  isThemeEntry = true;
  isThemeExit = false;
  

  constructor(private dialogRef: MatDialogRef<ModalNewTransactionComponent>,
              private transactionService: TransactionService,
              @Inject(MAT_DIALOG_DATA) public data: any){}

    ngOnInit(): void {
      if(this.data?.transaction) {
        const t = this.data.transaction

        this.isEditing = true;
        this.description = t.description;
        this.price = t.price;
        this.category = t.category;
        this.date = t.date;
        this.type = t.type;

      }
    }


  register() {
    const newTransaction: Omit<ITransaction, 'id'> = {
        description: this.description,
        price: Number(this.price),
        category: this.category,
        date: this.date,
        type: this.type
    };

    

    if(!this.isEditing) {
      this.transactionService.create(newTransaction);
    } else {
      this.transactionService.update(this.data.transaction.id, newTransaction);
    } 
    

    console.log(newTransaction)

    
    this.dialogRef.close();
  }

  close() {
    this.dialogRef.close();
  }

  toggleBackground(btn: string) {
    if(btn === "entry") { 
      this.isThemeEntry = true;
      this.isThemeExit = false;
    }
    if(btn === "exit") {
      this.isThemeExit = true;
      this.isThemeEntry = false;
    }
  }

}
