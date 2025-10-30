const btns = document.querySelectorAll('[data-category]');
const productsContainer = document.querySelector('#products');
const recProdContainer = document.querySelector("#rec-products");

const cartBox = document.querySelector("#cart");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const basketBtn = document.querySelector(".basket");
const closeBtn = document.querySelector("#close-cart");
const clearBtn = document.querySelector("#clear-cart");

let cart = [];

document.addEventListener("DOMContentLoaded", function () {

    loadCartFromStorage();
    renderCart();

    fetch(`./data/db-rec-prod.json`)
        .then(res => res.json())
        .then(data => renderRecProducts(data))

    fetch(`./data/db-all-pizzas.json`)
        .then(res => res.json())
        .then(data => renderProducts(data))
});


btns.forEach(btn => btn.addEventListener('click', function (e) {
    const category = btn.dataset.category;

    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add("active");

    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });

    fetch(`./data/db-${category}-pizzas.json`)
        .then(res => res.json())
        .then(data => renderProducts(data))
}));

function renderProducts(products) {
    productsContainer.innerHTML = "";

    
    products.forEach(p => {
        let ingredientsHTML = "";
    
        if (p.ingredients && p.ingredients.length > 0) {
          const ingredientsList = p.ingredients.map(i => `<li>${i}</li>`).join("");
    
          ingredientsHTML = `
            <div class="popover">
              <h4>Ingridients:</h4>
              <ul>${ingredientsList}</ul>
            </div>
          `;
        }
    
        productsContainer.innerHTML += `
          <div class="product-card">
            <img src="./src/img/${p.urlImg}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.price} UAH</p>
            ${ingredientsHTML}
            <button class="add-to-cart">Add to cart</button>
          </div>
        `;
      });
}

function renderRecProducts(products) {
    recProdContainer.innerHTML = "";

    
    products.forEach(p => {
        let ingredientsHTML = "";
    
        if (p.ingredients && p.ingredients.length > 0) {
          const ingredientsList = p.ingredients.map(i => `<li>${i}</li>`).join("");
    
          ingredientsHTML = `
            <div class="popover">
              <h4>Ingridients:</h4>
              <ul>${ingredientsList}</ul>
            </div>
          `;
        }
    
        recProdContainer.innerHTML += `
          <div class="product-card">
            <img src="./src/img/${p.urlImg}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.price} UAH</p>
            ${ingredientsHTML}
            <button class="add-to-cart">Add to cart</button>
          </div>
        `;
      });
}

document.body.addEventListener("click", (e) => {
    if (e.target && e.target.classList.contains("add-to-cart")) {
      const card = e.target.closest(".product-card");
      const name = card.querySelector("h3").textContent;
      const price = parseFloat(card.querySelector("p").textContent);
      const img = card.querySelector("img").getAttribute("src");
  
      const product = { name, price, img };
      addToCart(product);
    }
  });

function saveCartToStorage() {
    localStorage.setItem("pizzaCart", JSON.stringify(cart));
}

function addToCart(product) {
    cart.push(product);
    saveCartToStorage();
    renderCart();
}

basketBtn.addEventListener("click", () => {
    cartBox.style.display = "block";
  });
  closeBtn.addEventListener("click", () => {
    cartBox.style.display = "none";
  });

clearBtn.addEventListener("click", () => {
    cart = [];
    saveCartToStorage();
    renderCart();
});

function renderCart() {
    cartItems.innerHTML = '';

    let total =0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ${item.price} грн`;
        cartItems.appendChild(li);
        total +=item.price;
    });

    cartTotal.textContent =  total;
    basketBtn.textContent = `Cart (${cart.length})`;

}

function loadCartFromStorage() {
    const stored = localStorage.getItem("pizzaCart");
    if (stored) {
      cart = JSON.parse(stored);
    }
}

function openVideo() {
    window.open("https://www.youtube.com/shorts/nVLWW8kUS0U");
}
  