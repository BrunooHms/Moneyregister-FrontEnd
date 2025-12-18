import { NgModule } from "@angular/core"
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { AngularMaterialModule } from "../app/angular-material/angular-material.module";
import { NewTransactionButtonComponent } from "./new-transaction-button/new-transaction-button.component";
import { CardsValuesComponent } from "./cards-values/cards-values.component";
import { SearchBarButtonComponent } from "./search-bar-button/search-bar-button.component";
import { TransactionListComponent } from "./transaction-list/transaction-list.component";
import { ModalNewTransactionComponent } from "./modal-new-transaction/modal-new-transaction.component";
import { OnlyNumbersDirective } from "../app/directives/only-numbers.directive";
import { CurrencyMaskDirective } from "../app/directives/currency-mask.directive";
import { MatDialogContent, MatDialogActions } from "@angular/material/dialog";
import { MatDialogModule } from '@angular/material/dialog';





@NgModule({
    declarations: [
        NewTransactionButtonComponent,
        CardsValuesComponent,
        SearchBarButtonComponent,
        TransactionListComponent,
        ModalNewTransactionComponent
        
    ],
    imports: [
    CommonModule,
    FormsModule,
    AngularMaterialModule,
    OnlyNumbersDirective,
    CurrencyMaskDirective,
    MatDialogContent,
    MatDialogActions,
    MatDialogModule,
],
    exports: [
        NewTransactionButtonComponent,
        CardsValuesComponent,
        SearchBarButtonComponent,
        TransactionListComponent,
        ModalNewTransactionComponent
    ],

    providers: [
    ]
    
})

export class ComponentsModule { }