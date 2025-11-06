let  api_url = "http://127.0.0.1:3000/"; 

let productForm = document.getElementById('productForm');
let productNameInput = document.getElementById('productName');
let productSkuInput = document.getElementById('productSku');
let productPriceInput = document.getElementById('productPrice');
let productStockInput = document.getElementById('productStock');
let productIsActiveInput = document.getElementById('productIsActive');
let productDescriptionInput = document.getElementById('productDescription');
let cancelBtn = document.getElementById('cancelBtn');
let productCountDiv = document.getElementById('totalProducts');
let productsDiv = document.getElementById('productsList');


productForm.addEventListener("submit", async function(event) {
  event.preventDefault(); // stop page reload
  const product = {
    name: productNameInput.value,
    sku: productSkuInput.value,
    price:  parseFloat(productPriceInput.value),
    stock: parseInt(productStockInput.value),
    isActive: productIsActiveInput.checked,
    description: productDescriptionInput.value,
  };

   const response = await fetch(`${api_url}products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  const result = await response.json();
  console.log("Server response:", result);
  productsDiv.innerHTML = ''; // Clear current list
  await fetchProducts(); // Refresh product list

});

async function addProduct(product) {

}

async function deleteProduct(productId) {
  const response = await fetch(`${api_url}products/${productId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });
  const result = await response.json();
  console.log("Server response:", result);
  productsDiv.innerHTML = ''; // Clear current list
  await fetchProducts(); // Refresh product list
}

async function fetchProducts() {
    try {
        const response = await fetch(`${api_url}products`);
        const products = await response.json();
        // Display products in the DOM
       
        productCountDiv.textContent = `${products.length} products`;
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add("product-card");
            // Create internal structure
            productCard.innerHTML = `
                 <div class="product-header">
                        <div class="product-title">
                            <h3>${product.name}</h3>
                            <span class="product-sku">SKU: ${product.sku}</span>
                        </div>
                        <span class="product-status ${product.isActive ? 'status-active' : 'status-inactive'} ">
                             ${product.isActive ? 'Active' : 'Inactive'}
                        </span>
                    </div>
                    
                    <div class="product-details">
                        <div class="detail-item">
                            <div class="detail-label">Price</div>
                            <div class="detail-value">${product.price}</div>
                        </div>
                        <div class="detail-item">
                            <div class="detail-label">Stock</div>
                            <div class="detail-value">${product.stock ? product.stock + ' Units' : 'Out of stock'}</div>
                        </div>
                        <div class="detail-item">
                            <div class="detail-label">Value</div>
                            <div class="detail-value">${product.stock * product.price}</div>
                        </div>
                    </div>
                    
                    <div class="product-description">No description availabe</div>
                    
                    <div class="product-actions">
                        <button class="btn btn-edit" onclick="editProduct(${product.id})">Edit</button>
                        <button class="btn btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
                    </div> 
            `;
            productsDiv.appendChild(productCard);
        });
        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

document.addEventListener("DOMContentLoaded", async function() {
  // Your code here runs after the DOM is ready
  await fetchProducts();
});

