/* ==========================================
   FreshMart Grocery - script.js
   Simple beginner-friendly JavaScript
   Sections: Hamburger Menu, Slider, Products,
   Cart (localStorage), Search, Form Validation
========================================== */


/* ---------- 1. HAMBURGER MENU (Mobile Nav) ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  // Toggle the "active" class to show/hide mobile menu
  navLinks.classList.toggle("active");
});

// Close mobile menu automatically when a link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});


/* ---------- 2. IMAGE SLIDER ---------- */
const slidesContainer = document.getElementById("slides");
const totalSlides = document.querySelectorAll(".slide").length;
let currentSlide = 0;

function showSlide(index) {
  // Wrap around if index goes out of range
  if (index >= totalSlides) currentSlide = 0;
  else if (index < 0) currentSlide = totalSlides - 1;
  else currentSlide = index;

  // Move the slides container using CSS transform
  slidesContainer.style.transform = "translateX(" + (-currentSlide * 100) + "%)";
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

// Auto change slide every 3 seconds
setInterval(nextSlide, 3000);


/* ---------- 3. PRODUCT DATA ---------- */
// A simple array of product objects (acts like our "database")
const products = [
  { id: 1, name: "Apple",      price: 120, emoji: "🍎", color: "#ef9a9a" },
  { id: 2, name: "Banana",     price: 50,  emoji: "🍌", color: "#fff59d" },
  { id: 3, name: "Carrot",     price: 40,  emoji: "🥕", color: "#ffcc80" },
  { id: 4, name: "Broccoli",   price: 60,  emoji: "🥦", color: "#a5d6a7" },
  { id: 5, name: "Milk",       price: 55,  emoji: "🥛", color: "#90caf9" },
  { id: 6, name: "Cheese",     price: 150, emoji: "🧀", color: "#ffe082" },
  { id: 7, name: "Bread",      price: 45,  emoji: "🍞", color: "#d7ccc8" },
  { id: 8, name: "Cookies",    price: 90,  emoji: "🍪", color: "#bcaaa4" },
  { id: 9, name: "Juice",      price: 80,  emoji: "🧃", color: "#ce93d8" },
  { id: 10, name: "Water Bottle", price: 20, emoji: "💧", color: "#81d4fa" }
];

const productGrid = document.getElementById("productGrid");
const featuredGrid = document.getElementById("featuredGrid");
const noResult = document.getElementById("noResult");

// Function to create HTML for one product card
function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-image" style="background:${product.color}">${product.emoji}</div>
      <h4>${product.name}</h4>
      <p class="price">₹${product.price}</p>
      <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `;
}

// Function to display a list of products inside a given container
function displayProducts(list, container) {
  container.innerHTML = ""; // clear old content
  if (list.length === 0) {
    noResult.style.display = "block";
  } else {
    noResult.style.display = "none";
    list.forEach(function (product) {
      container.innerHTML += createProductCard(product);
    });
  }
}

// Show all products in the main Products section
displayProducts(products, productGrid);

// Show only first 4 products as "Featured" on the Home page
displayProducts(products.slice(0, 4), featuredGrid);


/* ---------- 4. SEARCH FEATURE ---------- */
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
  const keyword = searchInput.value.toLowerCase();

  // Filter products whose name includes the typed keyword
  const filtered = products.filter(function (product) {
    return product.name.toLowerCase().includes(keyword);
  });

  displayProducts(filtered, productGrid);
});


/* ---------- 5. CART SYSTEM (using localStorage) ---------- */
const cartCountEl = document.getElementById("cartCount");

// Get existing cart count from localStorage, or start at 0
let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;
cartCountEl.textContent = cartCount;

function addToCart(productId) {
  cartCount++; // increase count
  cartCountEl.textContent = cartCount;

  // Save updated count in localStorage so it stays after page reload
  localStorage.setItem("cartCount", cartCount);

  // Simple confirmation message
  const product = products.find(function (p) { return p.id === productId; });
  alert(product.name + " added to cart!");
}


/* ---------- 6. CONTACT FORM VALIDATION ---------- */
const contactForm = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop the form from submitting normally

  let isValid = true; // flag to track overall validity

  // ----- Name validation -----
  const nameInput = document.getElementById("name");
  const nameError = document.getElementById("nameError");
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name cannot be empty.";
    isValid = false;
  } else {
    nameError.textContent = "";
  }

  // ----- Email validation -----
  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  // Simple email pattern: text@text.text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  // ----- Phone validation -----
  const phoneInput = document.getElementById("phone");
  const phoneError = document.getElementById("phoneError");
  const phonePattern = /^[0-9]{10}$/; // exactly 10 digits
  if (!phonePattern.test(phoneInput.value.trim())) {
    phoneError.textContent = "Phone number must be exactly 10 digits.";
    isValid = false;
  } else {
    phoneError.textContent = "";
  }

  // ----- Message validation -----
  const messageInput = document.getElementById("message");
  const messageError = document.getElementById("messageError");
  if (messageInput.value.trim() === "") {
    messageError.textContent = "Message cannot be empty.";
    isValid = false;
  } else {
    messageError.textContent = "";
  }

  // ----- Final result -----
  if (isValid) {
    successMsg.style.display = "block";
    contactForm.reset(); // clear the form fields

    // Hide success message after 3 seconds
    setTimeout(function () {
      successMsg.style.display = "none";
    }, 3000);
  } else {
    successMsg.style.display = "none";
  }
});
