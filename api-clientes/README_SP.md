# API Clientes (solo Stored Procedures)

## Pasos MySQL (una sola vez)

```sql
-- 1) Entrar a MySQL y seleccionar la BD
USE api_db;

-- 2) Crear tabla (si no existe)
CREATE TABLE IF NOT EXISTS clientes (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(80) NOT NULL,
  apellido VARCHAR(80) NOT NULL,
  edad TINYINT UNSIGNED NOT NULL,
  dpi CHAR(13) NOT NULL UNIQUE,
  PRIMARY KEY (id)
);

-- 3) Crear/actualizar SPs
SOURCE sql/sp_clientes.sql;
```

## Variables de entorno

Crea un archivo `.env` (ya incluido de ejemplo) con:

```
PORT=3010
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=tu usuario
DB_PASS=tu contraseña
DB_NAME=tu_db
```

## Ejecutar API

```bash
npm install
npm run dev   # o npm start
```

## Endpoints

- GET /api/clientes
- GET /api/clientes/:id
- POST /api/clientes
- PUT /api/clientes/:id
- DELETE /api/clientes/:id

````

Payload POST/PUT
```json
{ "nombre":"Ana", "apellido":"López", "edad":22, "dpi":"1234567890123" }
````
