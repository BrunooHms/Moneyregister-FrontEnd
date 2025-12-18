import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { ITransaction } from '../../app/models/transaction.models';
import { TransactionService } from '../../app/services/transaction.service';
import { MatDialog } from '@angular/material/dialog';
import { ModalNewTransactionComponent } from '../modal-new-transaction/modal-new-transaction.component';

@Component({
  selector: 'app-transaction-list',
  standalone: false,
  templateUrl: './transaction-list.component.html',
  styleUrl: './transaction-list.component.scss'
})
export class TransactionListComponent implements OnInit {

    transactions$!: Observable<ITransaction[]>;
    totalPages = 1;
    currentPage = 1;

    constructor(private transactionService: TransactionService,
                private dialog: MatDialog) {}

    ngOnInit(): void {
        this.transactions$ = this.transactionService.transactions$;

        this.transactionService.transactions$.subscribe(() => {
          this.totalPages = this.transactionService.getTotalPages();
        })
    }

    

    changePage(page: number) {
      if(page < 1 || page > this.totalPages) return

      this.currentPage = page;
      this.transactionService.setPage(page);
      this.totalPages = this.transactionService.getTotalPages();
    }

    getMaterialIcon(page: number): string | null {
      const iconMap: any = {
        1: 'looks_one',
        2: 'looks_two',
        3: 'looks_3',
        4: 'looks_4',
        5: 'looks_5',
        6: 'looks_6'
      };

      return iconMap[page] || null;
    }


    editTransaction(transaction: ITransaction) {
      this.dialog.open(ModalNewTransactionComponent, {
        width: '30em',
        data: { transaction }   
      });
    }

    @ViewChild('deleteDialog') deleteDialog!: TemplateRef<any>;
    

    confirmDelete(id: number) {
      const dialogRef = this.dialog.open(this.deleteDialog);
    
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.transactionService.delete(id);
        }
      });
    }

  }

    
    





    
  
