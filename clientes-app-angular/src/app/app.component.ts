import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header class="header">
      <h1>Clientes</h1>
      <nav>
        <a routerLink="/clientes">Listado</a>
        <a routerLink="/clientes/nuevo">Nuevo</a>
      </nav>
    </header>
    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .header{display:flex;gap:1rem;align-items:center;padding:1rem;border-bottom:1px solid #ddd}
    nav a{margin-right:1rem}
    .container{padding:1rem;max-width:900px;margin:0 auto}
    table{width:100%;border-collapse:collapse}
    th, td{padding:.5rem;border-bottom:1px solid #eee}
    button{margin-right:.5rem}
    form{display:grid;gap:.75rem;max-width:600px}
    input{padding:.5rem;border:1px solid #ccc;border-radius:4px}
  `]
})
export class AppComponent {}
