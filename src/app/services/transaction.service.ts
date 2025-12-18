import { Injectable } from "@angular/core";
import { ITransaction } from "../models/transaction.models";
import { BehaviorSubject } from "rxjs";
import { TransactionApiService } from './transaction-api.service';
import { HttpClient } from '@angular/common/http';

@Injectable ({providedIn: 'root'})
export class TransactionService {
    private transactions: ITransaction[] = []
    private filteredTransactions: ITransaction[] = [];

    private transactionsSubject = new BehaviorSubject<ITransaction[]>(this.transactions);
    transactions$ = this.transactionsSubject.asObservable();

    private currentSearch: string = "";
    private pageSize = 2;
    private currentPage = 1;
    

    constructor(private api: TransactionApiService) {
    }

    private emitPaginated() {
        this.transactionsSubject.next(this.getPaginatedTransactions());
    }

    loadFromApi() {
        this.api.getAll().subscribe(data => {
        this.transactions = data;
        this.filteredTransactions = data;
        this.currentPage = 1; 
        this.apllyFilter(this.currentSearch);
      });
    }

    create(transaction: Omit<ITransaction, 'id'>) {
        this.api.create(transaction).subscribe(() => {
        this.loadFromApi();
      });
    }

    update(id: number, transaction: ITransaction) {
      this.api.update(id, transaction).subscribe(() => {
        this.loadFromApi();
      })
    }

    delete(id: number) {
      this.api.delete(id).subscribe(() => {
        this.loadFromApi();
      })
    }
    
  
      apllyFilter(search: string) {
        this.currentSearch = search;
        this.currentPage = 1;
    
        if (!search.trim()) {
          this.filteredTransactions = this.transactions;
        } else {
          const s = search.toLowerCase();
    
          this.filteredTransactions = this.transactions.filter(t =>
            t.description.toLowerCase().includes(s)
          );
        }
    
        this.emitPaginated();
      }



    getTotals() {
        const entrada = this.transactions
            .filter(t => t.type === 'entrada')
            .reduce((acc, t) => acc + t.price, 0)

        const saida = this.transactions
            .filter(t => t.type === 'saida')
            .reduce((acc,t) => acc + t.price, 0)

        return {
            entrada,
            saida,
            total: entrada - saida
        }
    }

    getPaginatedTransactions() {
        const start = (this.currentPage -1) * this.pageSize;
        const end = start + this.pageSize;

        return this.filteredTransactions.slice(start, end)
    }

    setPage(page: number) {
        this.currentPage = page;
        this.emitPaginated();
    }

    getTotalPages() {
        if(this.filteredTransactions.length === 0) return 1;
        return Math.ceil(this.filteredTransactions.length / this.pageSize);
    }

    
}

