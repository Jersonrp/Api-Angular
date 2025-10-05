import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ClientesService } from '../core/services/clientes.service';
import { Cliente } from '../core/models/cliente';

@Component({
  selector: 'app-clientes-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clientes-list.component.html',
  styleUrls: ['./clientes-list.component.scss']
})
export class ClientesListComponent implements OnInit {
  clientes: Cliente[] = [];
  loading = false;
  error = '';

  constructor(private api: ClientesService, private router: Router) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.api.getAll().subscribe({
      next: d => { this.clientes = d; this.loading = false; },
      error: e => { this.error = e?.error?.error || 'Error al cargar'; this.loading = false; }
    });
  }

  nuevo(): void { this.router.navigate(['/clientes/nuevo']); }
  editar(c: Cliente): void { this.router.navigate(['/clientes', c.id]); }
  eliminar(c: Cliente): void {
    if (!c.id) return;
    if (confirm(`¿Eliminar a ${c.nombre} ${c.apellido}?`)) {
      this.api.remove(c.id).subscribe({ next: () => this.load() });
    }
  }
}
