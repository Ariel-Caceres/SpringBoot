# Frontend simple - CRUD de productos

Copiá `index.html`, `styles.css` y `app.js` en:

`src/main/resources/static/`

La estructura queda así:

```text
src/main/resources/static/
├── index.html
├── styles.css
└── app.js
```

Después reiniciá Spring Boot y abrí:

`http://localhost:8080/`

El frontend consume estos endpoints:

- GET `/api/products`
- POST `/api/products`
- PUT `/api/products/{id}`
- DELETE `/api/products/{id}`

Asegurate de que el PUT real esté activo en tu Controller (no el método temporal `testUpdate`) y de que el DELETE llame al método correspondiente del Service.
