# Clientes App (Angular 17, Standalone, Formularios Reactivos)

## Requisitos
- Node.js 18+
- Angular CLI 17+ (`npm i -g @angular/cli`)
- API corriendo en `http://127.0.0.1:3010/api` (ajusta en `src/environments/environment.ts` si es necesario).

## Instalar
```bash
npm install
```

## Ejecutar
```bash
npm start
# se abrirá en http://localhost:4200
```

## Estructura
- Listado: `/clientes`
- Crear: `/clientes/nuevo`
- Editar: `/clientes/:id`

## Notas
- Valida `dpi` (13 dígitos) y `edad` (0–120).
- Servicio: `src/app/core/services/clientes.service.ts`.
- Modelo: `src/app/core/models/cliente.ts`.
