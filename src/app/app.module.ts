import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppComponent } from "./app.component";
import { ComponentsModule } from "../components/components.module";
import { OnlyNumbersDirective } from "./directives/only-numbers.directive";



@NgModule({
    declarations: [],
    imports: [      
        BrowserModule,
        ComponentsModule,
        AppComponent,
        OnlyNumbersDirective,
    ],
    providers:  [],
})

export class AppModule {  }