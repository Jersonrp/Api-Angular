import { Routes } from "@angular/router";
import { ClientesListComponent } from "./pages/clientes-list.component";
import { ClientesFormComponent } from "./pages/clientes-form.component";

export const appRoutes: Routes = [
  { path: "clientes", component: ClientesListComponent },
  { path: "clientes/nuevo", component: ClientesFormComponent },
  { path: "clientes/:id", component: ClientesFormComponent },
  { path: "", pathMatch: "full", redirectTo: "clientes" },
  { path: "**", redirectTo: "clientes" },
];
