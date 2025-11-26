import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Footer } from './component/footer/footer';
import { Header } from './component/header/header';
import { Prodects } from './component/prodects/prodects';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Header, Prodects, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Ecommerce-standalone');
}
