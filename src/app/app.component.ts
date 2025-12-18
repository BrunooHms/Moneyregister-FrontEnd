import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AngularMaterialModule } from "./angular-material/angular-material.module";
import { ComponentsModule } from "../components/components.module";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AngularMaterialModule, ComponentsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'money-register';
}
