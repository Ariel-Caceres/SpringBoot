const API_URL = "/api/products";

const productForm = document.getElementById("productForm");
const productsTable = document.getElementById("productsTable");
const message = document.getElementById("message");

const productIdInput = document.getElementById("productId");
const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const stockInput = document.getElementById("stock");

const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");
const formTitle = document.getElementById("formTitle");

let products = [];

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("No se pudieron cargar los productos");
        }

        products = await response.json();
        showProducts();
    } catch (error) {
        productsTable.innerHTML = `
            <tr><td colspan="5">${error.message}</td></tr>
        `;
    }
}

function showProducts() {
    productsTable.innerHTML = "";

    if (products.length === 0) {
        productsTable.innerHTML = `
            <tr><td colspan="5">No hay productos registrados.</td></tr>
        `;
        return;
    }

    products.forEach(product => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${product.id}</td>
            <td>${escapeHtml(product.name)}</td>
            <td>${product.price}</td>
            <td>${product.stock}</td>
            <td>
                <button class="edit-button" onclick="editProduct(${product.id})">Editar</button>
                <button class="delete-button" onclick="deleteProduct(${product.id})">Eliminar</button>
            </td>
        `;

        productsTable.appendChild(row);
    });
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

productForm.addEventListener("submit", async event => {
    event.preventDefault();

    const id = productIdInput.value;

    const product = {
        name: nameInput.value.trim(),
        price: Number(priceInput.value),
        stock: Number(stockInput.value)
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error("No se pudo guardar el producto");
        }

        message.textContent = id
            ? "Producto actualizado correctamente."
            : "Producto creado correctamente.";

        resetForm();
        await loadProducts();
    } catch (error) {
        message.textContent = error.message;
    }
});

function editProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    productIdInput.value = product.id;
    nameInput.value = product.name;
    priceInput.value = product.price;
    stockInput.value = product.stock;

    formTitle.textContent = "Editar producto";
    submitButton.textContent = "Guardar cambios";
    cancelButton.hidden = false;
    message.textContent = "";
}

async function deleteProduct(id) {
    const confirmed = confirm("¿Seguro que querés eliminar este producto?");

    if (!confirmed) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("No se pudo eliminar el producto");
        }

        message.textContent = "Producto eliminado correctamente.";
        await loadProducts();
    } catch (error) {
        message.textContent = error.message;
    }
}

function resetForm() {
    productForm.reset();
    productIdInput.value = "";
    formTitle.textContent = "Agregar producto";
    submitButton.textContent = "Guardar producto";
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", resetForm);
document.getElementById("reloadButton").addEventListener("click", loadProducts);

loadProducts();
