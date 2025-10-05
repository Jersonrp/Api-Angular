import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientesService } from '../core/services/clientes.service';
import { Cliente } from '../core/models/cliente';

@Component({
  selector: 'app-clientes-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './clientes-form.component.html',
  styleUrls: ['./clientes-form.component.scss']
})
export class ClientesFormComponent implements OnInit {
  id?: number;
  titulo = 'Nuevo cliente';
  error = '';
  form = this.fb.group({
    nombre:   ['', [Validators.required, Validators.maxLength(80)]],
    apellido: ['', [Validators.required, Validators.maxLength(80)]],
    edad:     [0,  [Validators.required, Validators.min(0), Validators.max(120)]],
    dpi:      ['', [Validators.required, Validators.pattern(/^\d{13}$/)]],
  });

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private api: ClientesService) {}

  ngOnInit(): void {
    const pid = this.route.snapshot.paramMap.get('id');
    if (pid) {
      this.id = Number(pid);
      this.titulo = 'Editar cliente';
      this.api.getById(this.id).subscribe({
        next: (c: Cliente) => this.form.patchValue(c),
        error: () => this.error = 'No se pudo cargar el cliente'
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) return;
    const data = this.form.value as Cliente;
    const obs = this.id ? this.api.update(this.id, data) : this.api.create(data);
    obs.subscribe({
      next: () => this.router.navigate(['/clientes']),
      error: (e) => this.error = e?.error?.error || 'Error guardando'
    });
  }

  cancelar(): void { this.router.navigate(['/clientes']); }
}
