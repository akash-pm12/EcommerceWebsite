// ── DATA ──
const PRODUCTS = [
  { id:1,  name:'Wireless Noise-Cancelling Headphones', category:'Electronics', price:3499, original:5999, emoji:'🎧', rating:4.7, reviews:1243, desc:'Premium over-ear headphones with active noise cancellation, 30hr battery life, and Hi-Res Audio certification.', badge:'SALE' },
  { id:2,  name:'Smart LED Desk Lamp', category:'Home', price:1299, original:1999, emoji:'💡', rating:4.5, reviews:876, desc:'Touch-dimming lamp with 5 colour temperatures, USB-A charging port, and memory function.', badge:'SALE' },
  { id:3,  name:'Running Shoes Pro X', category:'Fashion', price:2799, original:null, emoji:'👟', rating:4.8, reviews:2140, desc:'Lightweight mesh upper with responsive foam midsole, breathable design for long-distance comfort.', badge:'NEW' },
  { id:4,  name:'Mechanical Keyboard RGB', category:'Electronics', price:4199, original:5500, emoji:'⌨️', rating:4.6, reviews:987, desc:'TKL layout, Cherry MX switches, per-key RGB backlight, detachable USB-C cable.', badge:'SALE' },
  { id:5,  name:'Stainless Steel Water Bottle', category:'Home', price:799, original:null, emoji:'🥤', rating:4.9, reviews:3201, desc:'Double-wall vacuum insulation keeps drinks cold 24hrs / hot 12hrs. 750ml, BPA-free.', badge:'NEW' },
  { id:6,  name:'Leather Bi-fold Wallet', category:'Fashion', price:1099, original:1499, emoji:'👛', rating:4.4, reviews:654, desc:'Genuine top-grain leather, slim 6-slot card holder, RFID blocking lining.', badge:'SALE' },
  { id:7,  name:'Portable Bluetooth Speaker', category:'Electronics', price:2199, original:null, emoji:'🔊', rating:4.7, reviews:1678, desc:'360° sound, IPX7 waterproof, 20hr playtime, built-in mic for hands-free calls.', badge:'NEW' },
  { id:8,  name:'Yoga Mat Premium', category:'Sports', price:1599, original:2299, emoji:'🧘', rating:4.6, reviews:892, desc:'6mm non-slip natural rubber, alignment lines, carrying strap included. 183×61cm.', badge:'SALE' },
  { id:9,  name:'Ceramic Pour-Over Set', category:'Home', price:1899, original:null, emoji:'☕', rating:4.8, reviews:420, desc:'Hand-thrown ceramic dripper + server, stainless steel filter, serves 2 cups.', badge:'NEW' },
  { id:10, name:'Polarised Sunglasses', category:'Fashion', price:1249, original:1799, emoji:'🕶️', rating:4.5, reviews:773, desc:'UV400 protection, acetate frame, polarised lens, comes with hard case and cloth.', badge:'SALE' },
  { id:11, name:'Smart Watch Fitness', category:'Electronics', price:6999, original:9999, emoji:'⌚', rating:4.7, reviews:2340, desc:'Heart rate, SpO2, GPS, 5ATM water resistance, 14-day battery. Works with Android & iOS.', badge:'SALE' },
  { id:12, name:'Jump Rope Speed', category:'Sports', price:399, original:null, emoji:'🪢', rating:4.4, reviews:512, desc:'Ball-bearing handles, adjustable length, steel wire cable. Suitable for fitness & boxing.', badge:'NEW' },
];

// ── STATE ──
let cart = [];
let wishlist = new Set();
let activeCategory = 'All';
let currentModalProduct = null;
let filteredProducts = [...PRODUCTS];

// ── INIT ──
const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

function init() {
  renderCategories();
  renderProducts(PRODUCTS);
}

// ── PAGES ──
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  window.scrollTo(0, 0);
  if (name === 'wishlist') renderWishlist();
  if (name === 'checkout') renderCheckout();
}

// ── CATEGORIES ──
function renderCategories() {
  const el = document.getElementById('categoryList');
  el.innerHTML = categories.map(c =>
    `<button class="cat-pill ${c === activeCategory ? 'active' : ''}" onclick="filterCategory('${c}')">${c}</button>`
  ).join('');
}

function filterCategory(cat) {
  activeCategory = cat;
  const q = document.getElementById('searchInput').value.toLowerCase();
  filteredProducts = PRODUCTS.filter(p =>
    (cat === 'All' || p.category === cat) &&
    (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
  );
  renderCategories();
  renderProducts(filteredProducts);
  document.getElementById('sectionTitle').textContent = cat === 'All' ? 'All Products' : cat;
}

function handleSearch(q) {
  filteredProducts = PRODUCTS.filter(p =>
    (activeCategory === 'All' || p.category === activeCategory) &&
    (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
  );
  renderProducts(filteredProducts);
}

// ── PRODUCTS ──
function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  document.getElementById('productCount').textContent = `${products.length} products`;

  if (!products.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--mid)">
      <div style="font-size:48px;margin-bottom:12px">🔍</div>
      <p>No products found. Try a different search.</p>
    </div>`;
    return;
  }

  grid.innerHTML = products.map(p => {
    const inWish = wishlist.has(p.id);
    const cartItem = cart.find(c => c.id === p.id);
    return `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="product-img">
        ${p.badge ? `<span class="product-badge ${p.badge === 'NEW' ? 'new' : ''}">${p.badge}</span>` : ''}
        <button class="wishlist-btn ${inWish ? 'wishlisted' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id})" title="${inWish ? 'Remove from wishlist' : 'Add to wishlist'}">
          ${inWish ? '♥' : '♡'}
        </button>
        ${p.emoji}
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${getStars(p.rating)}</span>
          <span>${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="price-group">
            <span class="price">₹${p.price.toLocaleString()}</span>
            ${p.original ? `<span class="price-original">₹${p.original.toLocaleString()}</span>` : ''}
          </div>
          <button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id})" title="Add to cart">+</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function getStars(r) {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

// ── WISHLIST ──
function toggleWishlist(id) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast('Removed from wishlist');
  } else {
    wishlist.add(id);
    showToast('Added to wishlist ♥', 'success');
  }
  document.getElementById('wishlistCount').textContent = wishlist.size;
  renderProducts(filteredProducts);
}

function toggleWishlistFromModal() {
  if (!currentModalProduct) return;
  toggleWishlist(currentModalProduct.id);
  updateModalWishBtn();
}

function updateModalWishBtn() {
  const btn = document.getElementById('modalWishBtn');
  if (!btn || !currentModalProduct) return;
  const inWish = wishlist.has(currentModalProduct.id);
  btn.innerHTML = inWish ? '♥ In Wishlist' : '♡ Add to Wishlist';
  btn.style.color = inWish ? '#e11d48' : '';
}

function renderWishlist() {
  const grid = document.getElementById('wishlistGrid');
  const empty = document.getElementById('wishlistEmpty');
  const items = PRODUCTS.filter(p => wishlist.has(p.id));
  if (!items.length) {
    grid.innerHTML = '';
    empty.style.display = 'block';
  } else {
    empty.style.display = 'none';
    filteredProducts = items;
    activeCategory = 'All';
    grid.innerHTML = items.map(p => {
      const cartItem = cart.find(c => c.id === p.id);
      return `
      <div class="product-card" onclick="openModal(${p.id})">
        <div class="product-img">
          <button class="wishlist-btn wishlisted" onclick="event.stopPropagation();toggleWishlist(${p.id});renderWishlist()" title="Remove">♥</button>
          ${p.emoji}
        </div>
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-rating"><span class="stars">${getStars(p.rating)}</span><span>${p.rating}</span></div>
          <div class="product-footer">
            <div class="price-group">
              <span class="price">₹${p.price.toLocaleString()}</span>
              ${p.original ? `<span class="price-original">₹${p.original.toLocaleString()}</span>` : ''}
            </div>
            <button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id})" title="Add to cart">+</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }
}

// ── CART ──
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.name.split(' ').slice(0,2).join(' ')} added to cart`, 'success');
}

function addToCartFromModal() {
  if (currentModalProduct) {
    addToCart(currentModalProduct.id);
    closeModal();
  }
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartCount').textContent = total;

  const list = document.getElementById('cartItemsList');
  const summary = document.getElementById('cartSummary');
  const btn = document.getElementById('checkoutBtn');

  if (!cart.length) {
    list.innerHTML = `<div class="cart-empty"><div class="empty-icon">🛒</div><p>Your cart is empty</p></div>`;
    summary.style.display = 'none';
    btn.disabled = true;
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price.toLocaleString()} each</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const totalAmt = subtotal + shipping;

  document.getElementById('subtotalVal').textContent = `₹${subtotal.toLocaleString()}`;
  document.getElementById('shippingVal').textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
  document.getElementById('totalVal').textContent = `₹${totalAmt.toLocaleString()}`;

  summary.style.display = 'block';
  btn.disabled = false;
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('drawerOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('open');
}

// ── CHECKOUT ──
function goToCheckout() {
  closeCart();
  showPage('checkout');
  renderCheckout();
}

function renderCheckout() {
  const list = document.getElementById('orderItemsList');
  if (!cart.length) { showPage('home'); return; }

  list.innerHTML = cart.map(item => `
    <div class="order-item">
      <div class="order-item-img">${item.emoji}</div>
      <div>
        <div class="order-item-name">${item.name}</div>
        <div class="order-item-qty">Qty: ${item.qty}</div>
      </div>
      <span class="order-item-price">₹${(item.price * item.qty).toLocaleString()}</span>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  document.getElementById('co-subtotal').textContent = `₹${subtotal.toLocaleString()}`;
  document.getElementById('co-shipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
  document.getElementById('co-total').textContent = `₹${(subtotal + shipping).toLocaleString()}`;
}

function placeOrder() {
  const fields = ['firstName','lastName','email','address','city','pin','cardNum','expiry','cvv','cardName'];
  for (const f of fields) {
    const el = document.getElementById(f);
    if (!el.value.trim()) {
      el.focus();
      el.style.borderColor = 'var(--danger)';
      showToast('Please fill all fields');
      setTimeout(() => { el.style.borderColor = ''; }, 2000);
      return;
    }
  }
  const orderId = 'SN-' + Date.now().toString(36).toUpperCase();
  document.getElementById('orderIdDisplay').textContent = `Order ID: ${orderId}`;
  cart = [];
  updateCartUI();
  showPage('success');
}

// ── MODAL ──
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  currentModalProduct = p;
  document.getElementById('modalImg').textContent = p.emoji;
  document.getElementById('modalCategory').textContent = p.category;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalRating').innerHTML = `<span class="stars">${getStars(p.rating)}</span> ${p.rating} · ${p.reviews.toLocaleString()} reviews`;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalPrice').textContent = `₹${p.price.toLocaleString()}`;
  document.getElementById('modalOriginal').textContent = p.original ? `₹${p.original.toLocaleString()}` : '';
  updateModalWishBtn();
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
  currentModalProduct = null;
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('productModal')) closeModal();
}

// ── CARD FORMATTING ──
function formatCard(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 16);
  el.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2);
  el.value = v;
}

// ── TOAST ──
function showToast(msg, type = '') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

// ── KEYBOARD ──
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeCart(); }
});

init();
