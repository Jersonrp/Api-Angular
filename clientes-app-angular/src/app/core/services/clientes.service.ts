import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
// CORRECTO (tres niveles)
import { environment } from "../../../environments/environment";

import { Cliente } from "../models/cliente";

@Injectable({ providedIn: "root" })
export class ClientesService {
  private base = `${environment.apiUrl}/clientes`;
  constructor(private http: HttpClient) {}

  getAll(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.base);
  }
  getById(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.base}/${id}`);
  }
  create(data: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.base, data);
  }
  update(id: number, data: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.base}/${id}`, data);
  }
  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
