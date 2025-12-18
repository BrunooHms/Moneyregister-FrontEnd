import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ITransaction } from "../models/transaction.models";

@Injectable({ providedIn: 'root' })
export class TransactionApiService {

    private apiUrl = 'http://localhost:8080/transactions';

    constructor(private http: HttpClient) {}

    getAll() {
        return this.http.get<ITransaction[]>(this.apiUrl);
    }

    create(transaction: Omit<ITransaction, 'id'>) {
        return this.http.post<ITransaction>(this.apiUrl, transaction);
    }

    update(id: number, transaction: ITransaction) {
        return this.http.put<ITransaction>(`${this.apiUrl}/${id}`, transaction);
    }

    delete(id:number) {
        return this.http.delete(`${this.apiUrl}/${id}`)
    }

}