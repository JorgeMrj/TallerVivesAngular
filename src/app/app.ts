import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarDaisy } from "./navbar-daisy/navbar-daisy";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarDaisy, ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TallerVivesAngular');
}
