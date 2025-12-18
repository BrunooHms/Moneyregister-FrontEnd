import { NgModule } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from  '@angular/material/icon';
import { MatFormFieldModule } from  '@angular/material/form-field';
import { MatInputModule } from  '@angular/material/input';
import { MatDatepickerModule }from '@angular/material/datepicker';
import { MatSnackBarModule } from '@angular/material/snack-bar';




@NgModule({
    imports: [  MatButtonModule,
                MatIconModule,
                MatFormFieldModule,
                MatInputModule,
                MatDatepickerModule,
                MatSnackBarModule
            ],

    exports: [  MatButtonModule,
                MatIconModule,
                MatFormFieldModule,
                MatInputModule,
                MatDatepickerModule,
                MatSnackBarModule
            ],
            
})

export class AngularMaterialModule {}