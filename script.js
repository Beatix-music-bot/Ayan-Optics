const PHONE = "919064741156";
const CART_KEY = "ayan_optics_cart_v1";
const FAV_KEY = "ayan_optics_favs_v1";
const ORDER_COUNT_KEY = "ayan_optics_order_count_v1";
const DELIVERY_PREF_KEY = "ayan_optics_delivery_pref_v1";
const $ = id => document.getElementById(id);
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const formatINR = n => "₹" + Number(n || 0).toLocaleString("en-IN");

const PRODUCTS = [
  {
    id: "everyday-metal-acetate",
    category: "everyday-metal-acetate",
    categoryLabel: "Everyday Metal & Acetate",
    name: "Tortoise Fade Square Frame",
    img: "./Screenshot%202026-12-09%20201505.png",
    price: 849,
    mrp: 1199,
    offer: "Get ₹499 off on orders over ₹5,999 for your first 3 orders using code FIRSTORDER",
    desc: "Lightweight metal and acetate frame engineered for balanced all-day comfort from morning commute to late evening.",
    material: "Metal & Acetate",
    rim: "Full-Rim",
    weight: "18g",
    shades: [
      { name: "Antique Gold & Tortoise", color: "#b68c4a", filter: "none" },
      { name: "Matte Gunmetal", color: "#525860", filter: "grayscale(0.85) brightness(0.85)" },
      { name: "Rose Bronze", color: "#b97a63", filter: "sepia(0.45) hue-rotate(-18deg) saturate(1.25)" },
      { name: "Midnight Black", color: "#1c1f24", filter: "grayscale(1) brightness(0.65)" }
    ]
  },
  {
    id: "reading-glasses",
    category: "reading-glasses",
    categoryLabel: "Reading Glasses",
    name: "Classic Comfort Reading Glasses",
    img: "./Screenshot%202026-12-09%20201808.png",
    price: 499,
    mrp: 799,
    offer: "Get ₹499 off on orders over ₹5,999 for your first 3 orders using code FIRSTORDER",
    desc: "Crisp close-up clarity for books, newspapers, and mobile screens. Available in ready powers or custom progressive power.",
    material: "Lightweight Acetate",
    rim: "Full-Rim",
    weight: "16g",
    shades: [
      { name: "Glossy Jet Black", color: "#15181c", filter: "none" },
      { name: "Warm Amber Tortoise", color: "#8c542b", filter: "sepia(0.65) saturate(1.4) brightness(0.95)" },
      { name: "Slate Navy", color: "#2b4257", filter: "sepia(0.35) hue-rotate(175deg) saturate(1.3)" }
    ]
  },
  {
    id: "sunglasses",
    category: "sunglasses",
    categoryLabel: "Sunglasses",
    name: "Polarised UV400 Square Sunglasses",
    img: "./Screenshot%202026-12-09%20201843.png",
    price: 899,
    mrp: 1399,
    offer: "Get ₹499 off on orders over ₹5,999 for your first 3 orders using code FIRSTORDER",
    desc: "Bold geometric frame with UV400 sun protection to cut harsh highway and afternoon glare.",
    material: "Hand-Polished Acetate",
    rim: "Full-Rim",
    weight: "24g",
    shades: [
      { name: "Obsidian Smoke", color: "#181a1d", filter: "none" },
      { name: "Espresso Brown Tint", color: "#5c3c24", filter: "sepia(0.6) brightness(0.9)" },
      { name: "Emerald Green Tint", color: "#25493b", filter: "sepia(0.45) hue-rotate(105deg) saturate(1.2)" }
    ]
  },
  {
    id: "kids-frames",
    category: "kids-frames",
    categoryLabel: "Kids Frames",
    name: "Junior Flex Active Kids Frame",
    img: "./Screenshot%202026-12-09%20201919.png",
    price: 599,
    mrp: 899,
    offer: "Get ₹499 off on orders over ₹5,999 for your first 3 orders using code FIRSTORDER",
    desc: "Soft-touch, bend-resistant frame sized specifically for growing faces with non-slip temples.",
    material: "TR90 & Soft Silicone",
    rim: "Full-Rim",
    weight: "12g",
    shades: [
      { name: "Black & Crimson Red", color: "#c93b3b", filter: "none" },
      { name: "Black & Cobalt Blue", color: "#2d68c4", filter: "hue-rotate(215deg) saturate(1.25)" },
      { name: "Black & Lime Green", color: "#4da843", filter: "hue-rotate(105deg) saturate(1.15)" }
    ]
  },
  {
    id: "blue-cut-screen-frames",
    category: "blue-cut-screen-frames",
    categoryLabel: "Blue Cut Screen Frames",
    name: "Zero-Strain Blue-Cut Computer Frame",
    img: "./Screenshot%202026-12-09%20202031.png",
    price: 849,
    mrp: 1299,
    offer: "Get ₹499 off on orders over ₹5,999 for your first 3 orders using code FIRSTORDER",
    desc: "Designed for students, gamers, and office professionals spending long hours on phones and laptops.",
    material: "TR90 / Matte Acetate",
    rim: "Full-Rim",
    weight: "15g",
    shades: [
      { name: "Translucent Cobalt Blue", color: "#1f5aa6", filter: "none" },
      { name: "Crystal Clear Frost", color: "#cfd8e3", filter: "grayscale(0.9) brightness(1.25)" },
      { name: "Deep Teal", color: "#1c6e75", filter: "hue-rotate(-30deg) saturate(1.1)" }
    ]
  },
  {
    id: "rimless-semi-rimless",
    category: "rimless-semi-rimless",
    categoryLabel: "Rimless & Semi-Rimless",
    name: "Featherweight Titanium Rimless Frame",
    img: "./Screenshot%202026-12-09%20202149.png",
    price: 1199,
    mrp: 1799,
    offer: "Get ₹499 off on orders over ₹5,999 for your first 3 orders using code FIRSTORDER",
    desc: "Minimalist three-piece rimless mount crafted from corrosion-resistant titanium alloy.",
    material: "Titanium & Alloy",
    rim: "Rimless",
    weight: "11g",
    shades: [
      { name: "Brushed Silver & Black", color: "#b8c0c8", filter: "none" },
      { name: "Champagne Gold", color: "#c9a45c", filter: "sepia(0.55) saturate(1.45)" },
      { name: "Graphite Grey", color: "#4e555e", filter: "brightness(0.78)" }
    ]
  },
  {
    id: "tr90-flexible-frames",
    category: "tr90-flexible-frames",
    categoryLabel: "TR90 Flexible Frames",
    name: "AirFlex Ultra-Bend TR90 Frame",
    img: "./Screenshot%202026-12-09%20202220.png",
    price: 749,
    mrp: 1149,
    offer: "Get ₹499 off on orders over ₹5,999 for your first 3 orders using code FIRSTORDER",
    desc: "TR90 memory polymer springs back into shape without pinching behind the ears.",
    material: "TR90 Memory Polymer",
    rim: "Full-Rim",
    weight: "13g",
    shades: [
      { name: "Matte Carbon Black", color: "#1a1d22", filter: "none" },
      { name: "Havana Tortoise", color: "#7a4924", filter: "sepia(0.7) saturate(1.5) brightness(1.15)" },
      { name: "Midnight Navy", color: "#213654", filter: "sepia(0.4) hue-rotate(180deg) saturate(1.4) brightness(1.1)" }
    ]
  }
];

function getWholesaleDiscountRate(qty) {
  if (qty >= 100) return 0.25;
  if (qty >= 50) return 0.18;
  if (qty >= 20) return 0.10;
  return 0;
}

function getEffectiveFramePrice(basePrice, qty) {
  const rate = getWholesaleDiscountRate(qty);
  return Math.round(basePrice * (1 - rate));
}

function shareFrameOnWhatsApp(productId, shadeName) {
  const p = PRODUCTS.find(x => x.id === productId) || PRODUCTS[0];
  const baseUrl = window.location.href.split("?")[0].replace(/[^/]*$/, "");
  const link = baseUrl + "product.html?id=" + encodeURIComponent(p.id);
  const shadeText = shadeName ? " (" + shadeName + ")" : "";
  const text = "Check out *" + p.name + "*" + shadeText + " from Ayan Optics — " + formatINR(p.price) + "\n" + link;
  window.open("[https://wa.me/?text=](https://wa.me/?text=)" + encodeURIComponent(text), "_blank", "noopener");
}

/* Lens on / off (index page) */
const hero = $("hero");
const lb = $("lensBtn");
if (hero && lb) {
  lb.onclick = () => {
    const on = lb.getAttribute("aria-pressed") !== "true";
    lb.setAttribute("aria-pressed", String(on));
    hero.classList.toggle("off", !on);
    lb.textContent = on ? "Lens on · tap to take it off" : "Lens off · tap to put it back on";
  };
}

/* Index carousel buttons */
const rail = $("rail");
const go = d => {
  if (!rail || !rail.firstElementChild) return;
  rail.scrollBy({
    left: d * (rail.firstElementChild.offsetWidth + 16),
    behavior: reduce() ? "auto" : "smooth"
  });
};
if ($("prev")) $("prev").onclick = () => go(-1);
if ($("next")) $("next").onclick = () => go(1);

/* Favorites / Heart helpers */
function loadFavs() {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}
function saveFavs(ids) {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  } catch (e) {}
  renderFavs();
}
function toggleFav(id) {
  const favs = loadFavs();
  const idx = favs.indexOf(id);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.push(id);
  }
  saveFavs(favs);
}

function renderFavs() {
  const favs = loadFavs();
  document.querySelectorAll("[data-fav-count]").forEach(el => {
    el.textContent = String(favs.length);
  });
  document.querySelectorAll("[data-fav-id]").forEach(btn => {
    const active = favs.indexOf(btn.dataset.favId) >= 0;
    btn.classList.toggle("active", active);
    btn.textContent = active ? "♥" : "♡";
  });

  const box = $("favItems");
  if (!box) return;
  if (!favs.length) {
    box.innerHTML = '<p class="sub">No saved frames yet. Tap ♡ on any frame to save it here.</p>';
    return;
  }
  box.innerHTML = favs.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return "";
    return (
      '<div class="cart-item">' +
        '<div class="cart-item-top"><span>' + p.name + '</span><span>' + formatINR(p.price) + '</span></div>' +
        '<div class="cart-item-meta">' + p.categoryLabel + '</div>' +
        '<div class="cart-item-actions">' +
          '<a class="btn pri" style="min-height:34px;padding:0 14px;font-size:.82rem" href="./product.html?id=' + encodeURIComponent(p.id) + '">View →</a>' +
          '<button type="button" class="rm-btn" data-rm-fav="' + p.id + '">Remove</button>' +
        '</div>' +
      '</div>'
    );
  }).join("");

  box.querySelectorAll("[data-rm-fav]").forEach(btn => {
    btn.onclick = () => toggleFav(btn.dataset.rmFav);
  });
}

function openFavDrawer() {
  closeCartDrawer();
  renderFavs();
  if ($("favBackdrop")) {
    $("favBackdrop").hidden = false;
    $("favBackdrop").style.display = "block";
  }
  if ($("favDrawer")) {
    $("favDrawer").hidden = false;
    $("favDrawer").style.display = "flex";
  }
}
function closeFavDrawer() {
  if ($("favBackdrop")) {
    $("favBackdrop").hidden = true;
    $("favBackdrop").style.display = "none";
  }
  if ($("favDrawer")) {
    $("favDrawer").hidden = true;
    $("favDrawer").style.display = "none";
  }
}
closeFavDrawer();

/* Delivery preference persistence */
function loadDeliveryPref() {
  try {
    return localStorage.getItem(DELIVERY_PREF_KEY) || "Store pickup (Dangipara More, Siliguri, West Bengal – 734005)";
  } catch (e) {
    return "Store pickup (Dangipara More, Siliguri, West Bengal – 734005)";
  }
}
function saveDeliveryPref(val) {
  try {
    localStorage.setItem(DELIVERY_PREF_KEY, val);
  } catch (e) {}
}

function getCompletedOrderCount() {
  try {
    return Number(localStorage.getItem(ORDER_COUNT_KEY) || "0") || 0;
  } catch (e) {
    return 0;
  }
}
function incrementOrderCount() {
  try {
    localStorage.setItem(ORDER_COUNT_KEY, String(getCompletedOrderCount() + 1));
  } catch (e) {}
}

/* Cart helpers */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}
function saveCart(items) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (e) {}
  renderCart();
}
function clearCart() {
  try {
    localStorage.removeItem(CART_KEY);
  } catch (e) {}
  renderCart();
}

function addItemToCart(item) {
  const cart = loadCart();
  const key = item.id + "|" + item.shade + "|" + item.lensLabel;
  const existing = cart.find(x => x.key === key);
  if (existing) {
    existing.qty += item.qty;
    existing.framePrice = item.framePrice;
    existing.lensPrice = item.lensPrice;
  } else {
    cart.push(Object.assign({}, item, { key: key }));
  }
  saveCart(cart);
}

function getActiveCouponCode() {
  const drawerCoupon = $("custCoupon") ? $("custCoupon").value.trim().toUpperCase() : "";
  if (drawerCoupon) return drawerCoupon;
  const pdpCoupon = $("pdpCoupon") ? $("pdpCoupon").value.trim().toUpperCase() : "";
  return pdpCoupon;
}

function calcCartTotals(cart, couponRaw) {
  let subtotal = 0;
  cart.forEach(item => {
    subtotal += (item.framePrice + item.lensPrice) * item.qty;
  });
  const code = (couponRaw || "").trim().toUpperCase();
  const eligibleFirstThree = getCompletedOrderCount() < 3;
  const discount = (code === "FIRSTORDER" && eligibleFirstThree && subtotal > 5999) ? 499 : 0;
  const grandTotal = Math.max(0, subtotal - discount);
  return { subtotal, discount, grandTotal };
}

function generateOrderRef() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 3; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return "AO-" + mm + dd + "-" + code;
}

function renderCart() {
  const cart = loadCart();
  const totalCount = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = String(totalCount);
  });

  const itemsBox = $("cartItems");
  const sumBox = $("cartSummary");
  const formBox = $("checkoutForm");
  if (!itemsBox || !sumBox || !formBox) return;

  if (!cart.length) {
    itemsBox.innerHTML = '<p class="sub">Your cart is empty. Pick a frame to add and confirm your order.</p><a class="btn pri" href="./frames.html">Browse Frames</a>';
    sumBox.innerHTML = "";
    formBox.style.display = "none";
    return;
  }

  formBox.style.display = "grid";
  itemsBox.innerHTML = cart.map((item, idx) => {
    const linePrice = (item.framePrice + item.lensPrice) * item.qty;
    return (
      '<div class="cart-item">' +
        '<div class="cart-item-top"><span>' + item.name + ' × ' + item.qty + '</span><span>' + formatINR(linePrice) + '</span></div>' +
        '<div class="cart-item-meta">Lens: ' + item.lensLabel + '</div>' +
        '<div class="cart-item-meta">Shade: ' + item.shade + '</div>' +
        '<div class="cart-item-actions"><span class="mono">Unit: ' + formatINR(item.framePrice + item.lensPrice) + '</span><button type="button" class="rm-btn" data-remove-idx="' + idx + '">Remove</button></div>' +
      '</div>'
    );
  }).join("");

  itemsBox.querySelectorAll("[data-remove-idx]").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.removeIdx);
      const updated = loadCart();
      updated.splice(idx, 1);
      saveCart(updated);
    };
  });

  const totals = calcCartTotals(cart, getActiveCouponCode());
  sumBox.innerHTML =
    '<div class="sum-row"><span>Frames total</span><span>' + formatINR(totals.subtotal) + '</span></div>' +
    (totals.discount > 0 ? '<div class="sum-row" style="color:var(--ok)"><span>Coupon (FIRSTORDER)</span><span>− ' + formatINR(totals.discount) + '</span></div>' : '') +
    '<div class="sum-row total"><span>Total</span><span>' + formatINR(totals.grandTotal) + '</span></div>';
}

function openCartDrawer() {
  closeFavDrawer();
  if ($("pdpCoupon") && $("custCoupon") && !$("custCoupon").value && $("pdpCoupon").value) {
    $("custCoupon").value = $("pdpCoupon").value;
  }
  if ($("custDelivery")) {
    $("custDelivery").value = loadDeliveryPref();
  }
  renderCart();
  const backdrop = $("cartBackdrop");
  const drawer = $("cartDrawer");
  if (backdrop) {
    backdrop.hidden = false;
    backdrop.style.display = "block";
  }
  if (drawer) {
    drawer.hidden = false;
    drawer.style.display = "flex";
  }
}

function closeCartDrawer() {
  const backdrop = $("cartBackdrop");
  const drawer = $("cartDrawer");
  if (backdrop) {
    backdrop.hidden = true;
    backdrop.style.display = "none";
  }
  if (drawer) {
    drawer.hidden = true;
    drawer.style.display = "none";
  }
}

closeCartDrawer();

if ($("custCoupon")) {
  $("custCoupon").oninput = () => {
    if (loadCart().length) renderCart();
  };
}

if ($("custDelivery")) {
  $("custDelivery").value = loadDeliveryPref();
  $("custDelivery").onchange = () => {
    saveDeliveryPref($("custDelivery").value);
    if ($("custAddress")) {
      const isHome = $("custDelivery").value.indexOf("Home Delivery") === 0;
      $("custAddress").placeholder = isHome ? "Enter full address with PIN code *" : "Optional if doing store pickup";
    }
  };
  if ($("custAddress")) {
    const isHome = $("custDelivery").value.indexOf("Home Delivery") === 0;
    $("custAddress").placeholder = isHome ? "Enter full address with PIN code *" : "Optional if doing store pickup";
  }
}

document.addEventListener("click", e => {
  const target = e.target;
  if (!target) return;

  const shareBtn = target.closest("[data-share-id]");
  if (shareBtn) {
    e.preventDefault();
    e.stopPropagation();
    shareFrameOnWhatsApp(shareBtn.dataset.shareId, "");
    return;
  }

  const favBtn = target.closest("[data-fav-id]");
  if (favBtn) {
    e.preventDefault();
    e.stopPropagation();
    toggleFav(favBtn.dataset.favId);
    return;
  }

  if (target.closest("[data-open-favs]")) {
    e.preventDefault();
    openFavDrawer();
  } else if (target.closest("#closeFavs") || target.id === "favBackdrop") {
    e.preventDefault();
    closeFavDrawer();
  } else if (target.closest("[data-open-cart]")) {
    e.preventDefault();
    openCartDrawer();
  } else if (target.closest("#closeCart") || target.id === "cartBackdrop") {
    e.preventDefault();
    closeCartDrawer();
  }
});

/* Place order by WhatsApp & empty cart */
if ($("checkoutForm")) {
  $("checkoutForm").onsubmit = e => {
    e.preventDefault();
    const cart = loadCart();
    if (!cart.length) return;

    const name = $("custName").value.trim();
    const phone = $("custPhone").value.trim();
    const method = $("custDelivery") ? $("custDelivery").value : loadDeliveryPref();
    saveDeliveryPref(method);
    const addr = $("custAddress") ? $("custAddress").value.trim() : "";
    const coupon = getActiveCouponCode();
    const note = $("custNote") ? $("custNote").value.trim() : "";
    if (!name || !phone) return;

    const orderRef = generateOrderRef();
    const totals = calcCartTotals(cart, coupon);

    const itemBlocks = cart.map((item, i) => {
      const lineTotal = (item.framePrice + item.lensPrice) * item.qty;
      return (
        (i + 1) + ". " + item.name + " × " + item.qty + " = " + formatINR(lineTotal) + "\n" +
        "    Lens: " + item.lensLabel
      );
    }).join("\n\n");

    const pickupOrAddr = addr && method.indexOf("Home Delivery") === 0
      ? method + " — " + addr
      : method;

    const lines = [
      "Order Ref: " + orderRef,
      "New order – Ayan Optics",
      "",
      itemBlocks,
      "",
      "Frames total: " + formatINR(totals.subtotal),
      totals.discount > 0 ? "Discount (" + coupon + "): -" + formatINR(totals.discount) : "",
      totals.discount > 0 ? "Final total: " + formatINR(totals.grandTotal) : "",
      "",
      pickupOrAddr,
      "Name: " + name,
      "Mobile: " + phone,
      coupon ? "Coupon: " + coupon : "",
      "Note: " + (note || "None")
    ].filter(line => line !== undefined).join("\n");

    const waUrl = "[https://wa.me/](https://wa.me/)" + PHONE + "?text=" + encodeURIComponent(lines);
    incrementOrderCount();
    clearCart();
    $("checkoutForm").reset();
    if ($("custDelivery")) $("custDelivery").value = loadDeliveryPref();
    closeCartDrawer();
    window.location.href = waUrl;
  };
}

/* Filter category blocks on frames.html */
const filterBtns = document.querySelectorAll(".filter-btn");
const catBlocks = document.querySelectorAll(".cat-block[data-category]");
function applyFilter(cat) {
  filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === cat));
  catBlocks.forEach(block => {
    block.style.display = (cat === "all" || block.dataset.category === cat) ? "" : "none";
  });
}
if (filterBtns.length && catBlocks.length) {
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("cat") || "all";
  applyFilter(initialCat);
  filterBtns.forEach(btn => {
    btn.onclick = () => applyFilter(btn.dataset.filter);
  });
}

/* Product detail page (product.html) */
if ($("pdpRoot")) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  let selectedShade = product.shades[0];
  let angle = 0;
  let spinTimer = null;

  $("pdpCat").textContent = product.categoryLabel;
  $("pdpTitle").textContent = product.name;
  $("pdpDesc").textContent = product.desc;
  $("pdpMrp").textContent = formatINR(product.mrp);
  $("pdpOfferText").textContent = product.offer;
  if ($("pdpHeartBtn")) {
    $("pdpHeartBtn").dataset.favId = product.id;
    $("pdpHeartBtn").setAttribute("aria-label", "Save " + product.name);
  }
  if ($("pdpShareBtn")) {
    $("pdpShareBtn").onclick = () => shareFrameOnWhatsApp(product.id, selectedShade.name);
  }

  const imgEl = $("pdpImg");
  imgEl.src = product.img;
  imgEl.alt = product.name;

  $("pdpSpecs").innerHTML =
    "<div><dt>Material</dt><dd>" + product.material + "</dd></div>" +
    "<div><dt>Rim Style</dt><dd>" + product.rim + "</dd></div>" +
    "<div><dt>Weight</dt><dd>" + product.weight + "</dd></div>";

  function applyAngle(deg) {
    angle = ((deg + 180) % 360 + 360) % 360 - 180;
    const rad = (angle * Math.PI) / 180;
    const skewY = Math.sin(rad) * 4;
    imgEl.style.transform = "perspective(700px) rotateY(" + angle + "deg) skewY(" + skewY + "deg)";
    if ($("angleSlider")) $("angleSlider").value = String(Math.round(angle));
    if ($("angleLabel")) $("angleLabel").textContent = "360° View · " + Math.round(angle) + "° (Drag or slide to spin)";
  }

  const slider = $("angleSlider");
  if (slider) slider.oninput = () => applyAngle(Number(slider.value));

  const viewer = $("viewer360");
  let dragging = false;
  let startX = 0;
  let startAngle = 0;
  if (viewer) {
    viewer.onpointerdown = e => {
      dragging = true;
      startX = e.clientX;
      startAngle = angle;
      viewer.setPointerCapture(e.pointerId);
    };
    viewer.onpointermove = e => {
      if (!dragging) return;
      applyAngle(startAngle + (e.clientX - startX) * 0.6);
    };
    viewer.onpointerup = () => { dragging = false; };
    viewer.onpointercancel = () => { dragging = false; };
  }

  if ($("autoSpinBtn")) {
    $("autoSpinBtn").onclick = () => {
      if (spinTimer) {
        clearInterval(spinTimer);
        spinTimer = null;
        $("autoSpinBtn").classList.remove("active");
        $("autoSpinBtn").textContent = "Auto 360° Spin";
      } else {
        $("autoSpinBtn").classList.add("active");
        $("autoSpinBtn").textContent = "Stop Spin";
        spinTimer = setInterval(() => applyAngle(angle + 4), 40);
      }
    };
  }
  if ($("resetAngleBtn")) {
    $("resetAngleBtn").onclick = () => {
      if (spinTimer) {
        clearInterval(spinTimer);
        spinTimer = null;
        $("autoSpinBtn").classList.remove("active");
        $("autoSpinBtn").textContent = "Auto 360° Spin";
      }
      applyAngle(0);
    };
  }

  const swatchBox = $("shadeSwatches");
  function renderSwatches() {
    $("selectedShadeName").textContent = selectedShade.name;
    imgEl.style.filter = selectedShade.filter;
    swatchBox.innerHTML = product.shades.map((s, idx) =>
      '<button type="button" class="swatch-btn ' + (s.name === selectedShade.name ? "active" : "") + '" data-shade-idx="' + idx + '">' +
        '<span class="shade-dot" style="background:' + s.color + '"></span>' +
        '<span>' + s.name + '</span>' +
      '</button>'
    ).join("");
    swatchBox.querySelectorAll("[data-shade-idx]").forEach(btn => {
      btn.onclick = () => {
        selectedShade = product.shades[Number(btn.dataset.shadeIdx)];
        renderSwatches();
      };
    });
  }
  renderSwatches();

  const qtyInput = $("pdpQty");
  function getQtyForCalc() {
    const raw = qtyInput.value.trim();
    if (raw === "") return 0;
    const n = Number(raw);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(1000, Math.floor(n)));
  }

  function updateWholesaleUI(qty) {
    const rate = getWholesaleDiscountRate(qty);
    const slabTag = $("wholesaleSlabTag");
    const slabNote = $("wholesaleNote");
    const slabItems = document.querySelectorAll(".slab-item[data-slab]");
    slabItems.forEach(item => {
      const minQ = Number(item.dataset.slab);
      const isActive = (minQ === 100 && qty >= 100) || (minQ === 50 && qty >= 50 && qty < 100) || (minQ === 20 && qty >= 20 && qty < 50);
      item.classList.toggle("active", isActive);
    });
    const slabPrice = getEffectiveFramePrice(product.price, qty);
    if (slabTag) {
      slabTag.textContent = rate > 0 ? Math.round(rate * 100) + "% OFF (" + formatINR(slabPrice) + "/pc)" : "Retail Rate";
    }
    if (slabNote) {
      slabNote.textContent = rate > 0
        ? "Wholesale slab active for " + qty + " pcs: frame rate is " + formatINR(slabPrice) + " each (" + Math.round(rate * 100) + "% off)."
        : "Enter 20, 50, or 100+ frames in Quantity to apply wholesale slab rates automatically.";
    }
  }

  function getSelectedConfig() {
    const lensInput = document.querySelector('input[name="lensPkg"]:checked');
    const qty = getQtyForCalc();
    const lensPrice = lensInput ? Number(lensInput.value) : 0;
    const lensLabel = lensInput ? lensInput.dataset.label : "Frame Only";
    const framePrice = getEffectiveFramePrice(product.price, qty);
    const unitPrice = framePrice + lensPrice;
    const total = unitPrice * qty;

    updateWholesaleUI(qty);
    $("pdpUnitPrice").textContent = formatINR(unitPrice);
    if ($("mobileTotalPrice")) $("mobileTotalPrice").textContent = formatINR(total);
    return { qty, framePrice, lensPrice, lensLabel, unitPrice, total };
  }

  document.querySelectorAll('input[name="lensPkg"]').forEach(el => {
    el.onchange = getSelectedConfig;
  });

  qtyInput.oninput = () => {
    if (qtyInput.value === "") {
      getSelectedConfig();
      return;
    }
    let n = Number(qtyInput.value);
    if (!Number.isFinite(n) || n < 0) n = 0;
    if (n > 1000) {
      n = 1000;
      qtyInput.value = "1000";
    }
    getSelectedConfig();
  };

  qtyInput.onblur = () => {
    if (qtyInput.value.trim() === "") {
      qtyInput.value = "0";
      getSelectedConfig();
    }
  };

  $("qtyMinus").onclick = () => {
    const cur = getQtyForCalc();
    qtyInput.value = String(Math.max(0, cur - 1));
    getSelectedConfig();
  };
  $("qtyPlus").onclick = () => {
    const cur = getQtyForCalc();
    qtyInput.value = String(Math.min(1000, cur + 1));
    getSelectedConfig();
  };
  if ($("pdpCoupon")) {
    $("pdpCoupon").oninput = () => {
      if ($("custCoupon")) $("custCoupon").value = $("pdpCoupon").value;
      if (loadCart().length) renderCart();
    };
  }
  getSelectedConfig();

  function handleAdd(openAfter) {
    const cfg = getSelectedConfig();
    if (cfg.qty <= 0) {
      if ($("pdpToast")) $("pdpToast").textContent = "Quantity is 0. Increase quantity before adding to order.";
      return;
    }
    addItemToCart({
      id: product.id,
      name: product.name,
      framePrice: cfg.framePrice,
      shade: selectedShade.name,
      lensPrice: cfg.lensPrice,
      lensLabel: cfg.lensLabel,
      qty: cfg.qty
    });
    if ($("pdpToast")) {
      $("pdpToast").textContent = "Added " + product.name + " (" + selectedShade.name + " × " + cfg.qty + ") to cart.";
    }
    if (openAfter) openCartDrawer();
  }

  $("addToCartBtn").onclick = () => handleAdd(false);
  $("buyNowBtn").onclick = () => handleAdd(true);
  if ($("mobileBuyBtn")) $("mobileBuyBtn").onclick = () => handleAdd(true);

  const relGrid = $("relatedGrid");
  if (relGrid) {
    const others = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
    relGrid.innerHTML = others.map(p =>
      '<article class="frame-card is-in">' +
        '<button class="card-heart" type="button" data-fav-id="' + p.id + '" aria-label="Save ' + p.name + '">♡</button>' +
        '<a class="card-link" href="./product.html?id=' + encodeURIComponent(p.id) + '">' +
          '<img class="frame-thumb" src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
          '<span class="eyebrow" style="margin:0">' + p.categoryLabel + '</span>' +
          '<h3>' + p.name + '</h3>' +
          '<p>' + p.desc + '</p>' +
          '<dl class="frame-meta">' +
            '<div><dt>Material</dt><dd>' + p.material + '</dd></div>' +
            '<div><dt>Rim Style</dt><dd>' + p.rim + '</dd></div>' +
            '<div><dt>Weight</dt><dd>' + p.weight + '</dd></div>' +
          '</dl>' +
          '<div class="frame-price-row"><div><span class="frame-price">' + formatINR(p.price) + '</span><span class="frame-mrp">' + formatINR(p.mrp) + '</span></div><span class="frame-note">' + p.shades.length + ' shades</span></div>' +
        '</a>' +
        '<div class="card-actions">' +
          '<a class="btn pri" href="./product.html?id=' + encodeURIComponent(p.id) + '">View &amp; Order →</a>' +
          '<button class="btn share-btn" type="button" data-share-id="' + p.id + '">Share Frame</button>' +
        '</div>' +
      '</article>'
    ).join("");
    renderFavs();
  }
}

/* Visit helper on index.html */
const val = n => {
  const c = document.querySelector('input[name="' + n + '"]:checked');
  return c ? c.value : "";
};
function msg() {
  const w = val("why");
  const t = val("when");
  const bn = $("bn");
  const n = bn ? bn.value.trim() : "";
  if (!w || !t) return "";
  return [
    "Hi Ayan Optics, I’d like to visit.",
    "Requirement: " + w,
    "Preferred time: " + t,
    n ? "Name: " + n : ""
  ].filter(Boolean).join("\n");
}
function upd() {
  const pv = $("pv");
  const send = $("send");
  if (!pv || !send) return;
  const m = msg();
  pv.textContent = m || "Your message will appear here once you choose a requirement and a time.";
  send.disabled = !m;
}
document.querySelectorAll('input[name="why"],input[name="when"]').forEach(i => {
  i.onchange = upd;
});
if ($("bn")) $("bn").oninput = upd;
if ($("send")) {
  $("send").onclick = () => {
    const m = msg();
    if (!m) return;
    window.location.href = "[https://wa.me/](https://wa.me/)" + PHONE + "?text=" + encodeURIComponent(m);
  };
}

/* Open / closed status, in shop time (India) */
function nowMin() {
  try {
    const p = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const g = t => +p.find(x => x.type === t).value;
    return g("hour") * 60 + g("minute");
  } catch (e) {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  }
}
function status() {
  const m = nowMin(), O = 540, C = 1320;
  let t, s;
  if (m >= O && m < C) {
    s = C - m <= 60 ? "soon" : "open";
    t = (s === "soon" ? "Closing soon" : "Open now") + " · closes at 10:00 pm";
  } else {
    s = "closed";
    t = m < O ? "Closed · opens today at 9:00 am" : "Closed · opens tomorrow at 9:00 am";
  }
  document.querySelectorAll("[data-status]").forEach(e => {
    e.textContent = t;
    e.dataset.state = s;
  });
}
status();
setInterval(status, 60000);

/* Copy address / phone */
let ct;
document.querySelectorAll("[data-copy]").forEach(b => {
  b.onclick = async () => {
    const text = b.dataset.copy;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      try {
        const t = document.createElement("textarea");
        t.value = text;
        t.setAttribute("readonly", "");
        t.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(t);
        t.select();
        ok = document.execCommand("copy");
        t.remove();
      } catch (e2) {}
    }
    const f = $("cpy");
    if (!f) return;
    f.textContent = ok ? b.dataset.what + " copied." : "Could not copy automatically. Please copy: " + text;
    clearTimeout(ct);
    ct = setTimeout(() => { f.textContent = ""; }, 4000);
  };
});

renderCart();
renderFavs();
