// --- CHECKOUT SIMULATION ---
document.addEventListener('DOMContentLoaded', function() {
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutMsg = document.getElementById('checkoutMsg');
  if (checkoutBtn && checkoutMsg) {
    checkoutBtn.addEventListener('click', function() {
      if (cart.length === 0) {
        checkoutMsg.textContent = '';
        renderCart();
        return;
      }
      checkoutMsg.textContent = 'Thank you for your purchase!';
      cart = [];
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      renderCart();
      setTimeout(() => {
        checkoutMsg.textContent = '';
      }, 2000);
    });
  }
});
// --- PRODUCT SEARCH FUNCTIONALITY ---
document.addEventListener('DOMContentLoaded', function() {
  const searchField = document.querySelector('.search-field');
  if (searchField) {
    searchField.addEventListener('input', function() {
      const query = searchField.value.toLowerCase();
      document.querySelectorAll('.showcase').forEach(card => {
        const title = card.querySelector('.showcase-title')?.textContent.toLowerCase() || '';
        card.style.display = title.includes(query) ? '' : 'none';
      });
    });
  }
});
// --- WISHLIST FUNCTIONALITY ---
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function updateWishlistCount() {
  const wishlistCountEls = document.querySelectorAll('.action-btn ion-icon[name="heart-outline"] + .count');
  wishlistCountEls.forEach(el => el.textContent = wishlist.length);
}

function addToWishlist(product) {
  if (!wishlist.find(item => item.name === product.name)) {
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
  }
}

document.addEventListener('DOMContentLoaded', function() {
  updateWishlistCount();
  document.querySelectorAll('.add-to-wishlist-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const name = btn.getAttribute('data-product-name');
      addToWishlist({name});
      alert(`${name} added to wishlist!`);
    });
  });
});
// --- CART MODAL LOGIC ---
function renderCart() {
  const cartItemsDiv = document.getElementById('cartItems');
  const cartTotalDiv = document.getElementById('cartTotal');
  const checkoutMsg = document.getElementById('checkoutMsg');
  if (!cartItemsDiv || !cartTotalDiv) return;
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
    cartTotalDiv.textContent = '';
    if (checkoutMsg) checkoutMsg.textContent = '';
    return;
  }
  let html = '<ul>';
  let total = 0;
  cart.forEach((item, idx) => {
    html += `<li>${item.name} ($${item.price.toFixed(2)}) x ${item.qty} <button class=\"remove-cart-item\" data-idx=\"${idx}\">Remove</button></li>`;
    total += item.price * item.qty;
  });
  html += '</ul>';
  cartItemsDiv.innerHTML = html;
  cartTotalDiv.textContent = `Total: $${total.toFixed(2)}`;
  document.querySelectorAll('.remove-cart-item').forEach(btn => {
    btn.addEventListener('click', function() {
      const idx = parseInt(btn.getAttribute('data-idx'));
      cart.splice(idx, 1);
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      renderCart();
    });
  });
}

document.addEventListener('DOMContentLoaded', function() {
  const openCartBtn = document.getElementById('openCartModal');
  const cartModal = document.getElementById('cartModal');
  const closeCartBtn = document.getElementById('closeCartModal');
  const checkoutMsg = document.getElementById('checkoutMsg');
  if (openCartBtn && cartModal && closeCartBtn) {
    openCartBtn.addEventListener('click', function() {
      cartModal.classList.remove('closed');
      if (checkoutMsg) checkoutMsg.textContent = '';
      renderCart();
    });
    closeCartBtn.addEventListener('click', function() {
      cartModal.classList.add('closed');
      if (checkoutMsg) checkoutMsg.textContent = '';
    });
  }
});
// --- CART FUNCTIONALITY ---
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  const cartCountEls = document.querySelectorAll('.action-btn ion-icon[name="bag-handle-outline"] + .count');
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEls.forEach(el => el.textContent = count);
}

function addToCart(product) {
  const existing = cart.find(item => item.name === product.name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({...product, qty: 1});
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const name = btn.getAttribute('data-product-name');
      const price = parseFloat(btn.getAttribute('data-product-price'));
      addToCart({name, price});
      alert(`${name} added to cart!`);
    });
  });
});
'use strict';

// modal variables
const modal = document.querySelector('[data-modal]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalCloseOverlay = document.querySelector('[data-modal-overlay]');

// modal function
const modalCloseFunc = function () { modal.classList.add('closed') }

// modal eventListener
modalCloseOverlay.addEventListener('click', modalCloseFunc);
modalCloseBtn.addEventListener('click', modalCloseFunc);





// notification toast variables
const notificationToast = document.querySelector('[data-toast]');
const toastCloseBtn = document.querySelector('[data-toast-close]');

// notification toast eventListener
toastCloseBtn.addEventListener('click', function () {
  notificationToast.classList.add('closed');
});





// mobile menu variables
const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

for (let i = 0; i < mobileMenuOpenBtn.length; i++) {

  // mobile menu function
  const mobileMenuCloseFunc = function () {
    mobileMenu[i].classList.remove('active');
    overlay.classList.remove('active');
  }

  mobileMenuOpenBtn[i].addEventListener('click', function () {
    mobileMenu[i].classList.add('active');
    overlay.classList.add('active');
  });

  mobileMenuCloseBtn[i].addEventListener('click', mobileMenuCloseFunc);
  overlay.addEventListener('click', mobileMenuCloseFunc);

}





// accordion variables
const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

for (let i = 0; i < accordionBtn.length; i++) {

  accordionBtn[i].addEventListener('click', function () {

    const clickedBtn = this.nextElementSibling.classList.contains('active');

    for (let i = 0; i < accordion.length; i++) {

      if (clickedBtn) break;

      if (accordion[i].classList.contains('active')) {

        accordion[i].classList.remove('active');
        accordionBtn[i].classList.remove('active');

      }

    }

    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');

  });

}