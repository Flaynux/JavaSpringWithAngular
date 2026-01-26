import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Produtos } from './produtos/produtos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Produtos],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Angular');
}
