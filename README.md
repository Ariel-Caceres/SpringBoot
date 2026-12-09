# Stockly — Frontend para Product CRUD

Frontend estático (HTML, CSS y JavaScript) para consumir la API de Spring Boot.

## Instalación

Copiá los tres archivos:
- `index.html`
- `styles.css`
- `app.js`

a esta carpeta de tu proyecto Spring Boot:

`src/main/resources/static/`

La estructura debería quedar así:

```text
src/
└── main/
    └── resources/
        └── static/
            ├── index.html
            ├── styles.css
            └── app.js
```

Reiniciá Spring Boot y abrí:

`http://localhost:8080/`

No hace falta configurar CORS porque el frontend y la API se sirven desde el mismo origen.

## Endpoints esperados

| Método | Ruta | Uso |
|---|---|---|
| GET | `/api/products` | Listar productos |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/{id}` | Actualizar producto |
| DELETE | `/api/products/{id}` | Eliminar producto |

La API debe recibir/devolver propiedades `id`, `name`, `price` y `stock`.

## Importante: revisar el PUT

Si todavía tenés el método temporal `testUpdate`, reemplazalo por el método real de actualización:

```java
@PutMapping("/{id}")
public Product updateProduct(
        @PathVariable Long id,
        @RequestBody Product product) {
    return productService.updateProduct(id, product);
}
```

Y asegurate de tener el método `deleteProduct` en el Service y el endpoint DELETE en el Controller.

El frontend muestra precios en ARS. Cambiá la configuración `currency: "ARS"` en `app.js` si querés otra moneda.
