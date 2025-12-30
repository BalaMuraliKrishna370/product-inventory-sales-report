let products = JSON.parse(localStorage.getItem("products")) || [];

function loadProducts() {
  if (products.length > 0) {
    displayProducts(products);
    return;
  }

  fetch("https://fakestoreapi.com/products?limit=5")
    .then(res => res.json())
    .then(data => {
      products = data.map(p => ({
        id: p.id,
        name: p.title,
        price: Math.round(p.price),
        quantity: Math.floor(Math.random() * 20) + 1
      }));
      saveToLocalStorage();
      displayProducts(products);
    });
}

loadProducts();

function saveProduct() {
  const id = document.getElementById("productId").value;
  const name = document.getElementById("name").value;
  const price = Number(document.getElementById("price").value);
  const quantity = Number(document.getElementById("quantity").value);

  if (!name || !price || !quantity) {
    alert("All fields required");
    return;
  }

  if (id) {
    products = products.map(p =>
      p.id == id ? { ...p, name, price, quantity } : p
    );
  } else {
    products = [
      ...products,
      { id: Date.now(), name, price, quantity }
    ];
  }

  saveToLocalStorage();
  clearForm();
  displayProducts(products);
}

function editProduct(id) {
  const product = products.find(p => p.id === id);
  document.getElementById("productId").value = product.id;
  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("quantity").value = product.quantity;
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveToLocalStorage();
  displayProducts(products);
}

function displayProducts(data) {
  const table = document.getElementById("productTable");
  table.innerHTML = "";

  data.map(p => {
    table.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>₹${p.price}</td>
        <td>${p.quantity}</td>
        <td>₹${p.price * p.quantity}</td>
        <td>
          <button onclick="editProduct(${p.id})">Edit</button>
          <button onclick="deleteProduct(${p.id})">Delete</button>
        </td>
      </tr>
    `;
  });

  calculateSummary(data);
}

function calculateSummary(data) {
  const totalItems = data.reduce((sum, p) => sum + p.quantity, 0);
  const totalValue = data.reduce((sum, p) => sum + p.price * p.quantity, 0);

  document.getElementById("summary").innerText =
    `Total Items: ${totalItems} | Total Inventory Value: ₹${totalValue}`;
}

function showLowStock() {
  const lowStock = products.filter(p => p.quantity < 5);
  displayProducts(lowStock);
}

function showAll() {
  displayProducts(products);
}

function saveToLocalStorage() {
  localStorage.setItem("products", JSON.stringify(products));
}

function clearForm() {
  document.getElementById("productId").value = "";
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("quantity").value = "";
}
