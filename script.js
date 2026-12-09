const PHONE = "919064741156";
const CART_KEY = "ayan_optics_cart_v1";
const $ = id => document.getElementById(id);
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const formatINR = n => "₹" + Number(n || 0).toLocaleString("en-IN");

/* Complete product catalog using uploaded frame photos */
const PRODUCTS = [
  {
    id: "everyday-metal-acetate",
    category: "everyday-metal-acetate",
    categoryLabel: "Everyday Metal & Acetate",
    name: "Everyday Metal & Acetate Frame",
    img: "./Screenshot%202026-12-09%20201505.png",
    price: 799,
    mrp: 1199,
    inStock: true,
    offer: "Buy with Blue-Cut lenses & save extra ₹150 at checkout",
    desc: "Lightweight double-bridge metal and acetate frame engineered for balanced all-day comfort from morning commute to late evening.",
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
    inStock: true,
    offer: "Free hard case & microfiber lens cloth included",
    desc: "Crisp close-up clarity for books, newspapers, and mobile screens. Available in ready powers (+1.00 to +3.00) or custom progressive power.",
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
    inStock: true,
    offer: "Flat ₹500 OFF MRP · UV400 & Glare-Block Coated",
    desc: "Bold geometric frame with UV400 sun protection to cut harsh highway and afternoon glare. Can also be fitted with powered sun lenses.",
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
    inStock: true,
    offer: "Includes free elastic sport strap for school & play",
    desc: "Soft-touch, bend-resistant frame sized specifically for growing faces with non-slip temples that stay put during play.",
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
    inStock: true,
    offer: "Best Seller · Anti-fatigue coating for 8+ hr screen use",
    desc: "Designed for students, gamers, and office professionals spending long hours on phones and laptops. Available in zero-power or custom power.",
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
    inStock: true,
    offer: "Premium Titanium Bridge · Ultra-light 11g build",
    desc: "Minimalist three-piece rimless mount crafted from corrosion-resistant titanium alloy for an executive, barely-there feel.",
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
    inStock: true,
    offer: "Bend-tested memory polymer · Free lens cleaner spray",
    desc: "Swiss-technology TR90 memory polymer springs back into shape without pinching behind the ears, ideal for rough daily wear.",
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

/* Cart state & helpers */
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
  const key = `${item.id}|${item.shade}|${item.lensLabel}|${item.deliveryLabel}`;
  const existing = cart.find(x => x.key === key);
  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.push({ ...item, key });
  }
  saveCart(cart);
}

function calcCartTotals(cart) {
  let subtotal = 0;
  let deliveryTotal = 0;
  cart.forEach(item => {
    const unitTotal = item.framePrice + item.lensPrice;
    subtotal += unitTotal * item.qty;
    deliveryTotal += item.deliveryFee;
  });
  // Free standard delivery if subtotal >= 999
  if (subtotal >= 999) {
    deliveryTotal = cart.reduce((acc, item) => acc + (item.deliveryFee === 60 ? 0 : item.deliveryFee), 0);
  }
  const discount = subtotal >= 1499 ? 200 : 0;
  const grandTotal = Math.max(0, subtotal + deliveryTotal - discount);
  return { subtotal, deliveryTotal, discount, grandTotal };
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
    itemsBox.innerHTML = `<p class="sub">Your cart is empty. Browse our frames and pick your favorite shade and lens package.</p><a class="btn pri" href="./frames.html">Browse Frames</a>`;
    sumBox.innerHTML = "";
    formBox.style.display = "none";
    return;
  }

  formBox.style.display = "grid";
  itemsBox.innerHTML = cart.map((item, idx) => {
    const linePrice = (item.framePrice + item.lensPrice) * item.qty;
    return `
      <div class="cart-item">
        <div class="cart-item-top">
          <span>${item.name} × ${item.qty}</span>
          <span>${formatINR(linePrice)}</span>
        </div>
        <div class="cart-item-meta">Shade: ${item.shade}</div>
        <div class="cart-item-meta">Lens: ${item.lensLabel} (+${formatINR(item.lensPrice)})</div>
        <div class="cart-item-meta">Delivery: ${item.deliveryLabel}</div>
        <div class="cart-item-actions">
          <span class="mono">Unit: ${formatINR(item.framePrice + item.lensPrice)}</span>
          <button type="button" class="rm-btn" data-remove-idx="${idx}">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  itemsBox.querySelectorAll("[data-remove-idx]").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.removeIdx);
      const updated = loadCart();
      updated.splice(idx, 1);
      saveCart(updated);
    };
  });

  const { subtotal, deliveryTotal, discount, grandTotal } = calcCartTotals(cart);
  sumBox.innerHTML = `
    <div class="sum-row"><span>Frames &amp; Lenses Subtotal</span><span>${formatINR(subtotal)}</span></div>
    <div class="sum-row"><span>Delivery Charges</span><span>${deliveryTotal === 0 ? "FREE" : formatINR(deliveryTotal)}</span></div>
    ${discount > 0 ? `<div class="sum-row" style="color:var(--ok)"><span>Offer Applied (AYAN200)</span><span>− ${formatINR(discount)}</span></div>` : ""}
    <div class="sum-row total"><span>Total Payable</span><span>${formatINR(grandTotal)}</span></div>
  `;
}

function openCartDrawer() {
  renderCart();
  if ($("cartBackdrop")) $("cartBackdrop").hidden = false;
  if ($("cartDrawer")) $("cartDrawer").hidden = false;
}
function closeCartDrawer() {
  if ($("cartBackdrop")) $("cartBackdrop").hidden = true;
  if ($("cartDrawer")) $("cartDrawer").hidden = true;
}

document.querySelectorAll("[data-open-cart]").forEach(btn => {
  btn.onclick = openCartDrawer;
});
if ($("closeCart")) $("closeCart").onclick = closeCartDrawer;
if ($("cartBackdrop")) $("cartBackdrop").onclick = closeCartDrawer;

/* Place order via WhatsApp from cart & empty cart afterward */
if ($("checkoutForm")) {
  $("checkoutForm").onsubmit = e => {
    e.preventDefault();
    const cart = loadCart();
    if (!cart.length) return;

    const name = $("custName").value.trim();
    const phone = $("custPhone").value.trim();
    const address = $("custAddress").value.trim();
    const note = $("custNote").value.trim();
    if (!name || !phone || !address) return;

    const { subtotal, deliveryTotal, discount, grandTotal } = calcCartTotals(cart);
    const lines = [
      "*NEW ORDER — AYAN OPTICS*",
      "--------------------------------",
      ...cart.map((item, i) =>
        `${i + 1}. *${item.name}* (Qty: ${item.qty})
   • Shade: ${item.shade}
   • Lens: ${item.lensLabel}
   • Delivery: ${item.deliveryLabel}
   • Item Total: ${formatINR((item.framePrice + item.lensPrice) * item.qty)}`
      ),
      "--------------------------------",
      `Subtotal: ${formatINR(subtotal)}`,
      `Delivery: ${deliveryTotal === 0 ? "FREE" : formatINR(deliveryTotal)}`,
      discount > 0 ? `Offer Discount: -${formatINR(discount)}` : "",
      `*Grand Total: ${formatINR(grandTotal)}*`,
      "--------------------------------",
      `*Customer:* ${name}`,
      `*Contact:* ${phone}`,
      `*Address / Pickup:* ${address}`,
      note ? `*Note / Rx:* ${note}` : ""
    ].filter(Boolean).join("
");

    const waUrl = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(lines);
    clearCart();
    $("checkoutForm").reset();
    closeCartDrawer();
    window.open(waUrl, "_blank", "noopener");
  };
}

/* Render catalog cards (frames.html) */
function renderCatalog(filterCat = "all") {
  const grid = $("catalogGrid");
  if (!grid) return;

  const list = filterCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filterCat);
  grid.innerHTML = list.map(p => {
    const save = p.mrp - p.price;
    const dots = p.shades.map(s => `<span class="shade-dot" style="background:${s.color}" title="${s.name}"></span>`).join("");
    return `
      <article class="frame-card">
        <a class="card-link" href="./product.html?id=${encodeURIComponent(p.id)}">
          <div class="card-top-badges">
            <span class="badge ${p.inStock ? "stock" : "out"}">${p.inStock ? "In Stock" : "Out of Stock"}</span>
            <div class="shade-dots" aria-label="Available shades">${dots}</div>
          </div>
          <img class="frame-thumb" src="${p.img}" alt="${p.name}" loading="lazy">
          <span class="eyebrow" style="margin:0">${p.categoryLabel}</span>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <dl class="frame-meta">
            <div><dt>Material</dt><dd>${p.material}</dd></div>
            <div><dt>Rim</dt><dd>${p.rim}</dd></div>
            <div><dt>Weight</dt><dd>${p.weight}</dd></div>
          </dl>
          <div class="frame-price-row">
            <div>
              <span class="frame-price">${formatINR(p.price)}</span>
              <span class="frame-mrp">${formatINR(p.mrp)}</span>
            </div>
            <span class="frame-note">Save ${formatINR(save)}</span>
          </div>
        </a>
        <a class="btn pri" href="./product.html?id=${encodeURIComponent(p.id)}">View Shades, 360° &amp; Order →</a>
      </article>
    `;
  }).join("");
}

const filterBtns = document.querySelectorAll(".filter-btn");
if ($("catalogGrid")) {
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("cat") || "all";
  filterBtns.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === initialCat);
    btn.onclick = () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle("active", b === btn));
      renderCatalog(cat);
    };
  });
  renderCatalog(initialCat);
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
  $("pdpSave").textContent = "Save " + formatINR(product.mrp - product.price);
  $("pdpOfferText").textContent = "Offer: " + product.offer;
  $("pdpOfferBadge").textContent = "Save " + formatINR(product.mrp - product.price);
  $("pdpStock").textContent = product.inStock ? "In Stock · Ready to Ship" : "Out of Stock";
  $("pdpStock").className = "badge " + (product.inStock ? "stock" : "out");

  const imgEl = $("pdpImg");
  imgEl.src = product.img;
  imgEl.alt = product.name;

  $("pdpSpecs").innerHTML = `
    <div><dt>Material</dt><dd>${product.material}</dd></div>
    <div><dt>Rim Style</dt><dd>${product.rim}</dd></div>
    <div><dt>Weight</dt><dd>${product.weight}</dd></div>
  `;

  function applyAngle(deg) {
    angle = ((deg + 180) % 360 + 360) % 360 - 180;
    const rad = (angle * Math.PI) / 180;
    const scaleX = Math.cos(rad);
    const skewY = Math.sin(rad) * 4;
    imgEl.style.transform = `perspective(700px) rotateY(${angle}deg) skewY(${skewY}deg)`;
    if ($("angleSlider")) $("angleSlider").value = String(Math.round(angle));
    if ($("angleLabel")) $("angleLabel").textContent = `360° View · ${Math.round(angle)}° (Drag or slide to spin)`;
    void scaleX;
  }

  const slider = $("angleSlider");
  if (slider) {
    slider.oninput = () => applyAngle(Number(slider.value));
  }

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
      const dx = e.clientX - startX;
      applyAngle(startAngle + dx * 0.6);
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

  /* Shade swatches */
  const swatchBox = $("shadeSwatches");
  function renderSwatches() {
    $("selectedShadeName").textContent = selectedShade.name;
    imgEl.style.filter = selectedShade.filter;
    swatchBox.innerHTML = product.shades.map((s, idx) => `
      <button type="button" class="swatch-btn ${s.name === selectedShade.name ? "active" : ""}" data-shade-idx="${idx}">
        <span class="shade-dot" style="background:${s.color}"></span>
        <span>${s.name}</span>
      </button>
    `).join("");
    swatchBox.querySelectorAll("[data-shade-idx]").forEach(btn => {
      btn.onclick = () => {
        selectedShade = product.shades[Number(btn.dataset.shadeIdx)];
        renderSwatches();
      };
    });
  }
  renderSwatches();

  /* Dynamic price calculation */
  function getSelectedConfig() {
    const lensInput = document.querySelector('input[name="lensPkg"]:checked');
    const delivInput = document.querySelector('input[name="deliveryOpt"]:checked');
    const qty = Math.max(1, Math.min(20, Number($("pdpQty").value) || 1));
    $("pdpQty").value = String(qty);

    const lensPrice = lensInput ? Number(lensInput.value) : 0;
    const lensLabel = lensInput ? lensInput.dataset.label : "Frame Only";
    const rawDeliv = delivInput ? Number(delivInput.value) : 0;
    const deliveryLabel = delivInput ? delivInput.dataset.label : "Store Pickup";

    const subtotal = (product.price + lensPrice) * qty;
    const deliveryFee = (rawDeliv === 60 && subtotal >= 999) ? 0 : rawDeliv;
    const discount = subtotal >= 1499 ? 200 : 0;
    const total = Math.max(0, subtotal + deliveryFee - discount);

    if ($("stdShipFee")) {
      $("stdShipFee").textContent = subtotal >= 999 ? "FREE" : "+ ₹60";
    }
    $("pdpTotalPrice").textContent = formatINR(total);
    return { qty, lensPrice, lensLabel, deliveryFee, deliveryLabel, subtotal, discount, total };
  }

  document.querySelectorAll('input[name="lensPkg"], input[name="deliveryOpt"]').forEach(el => {
    el.onchange = getSelectedConfig;
  });
  $("pdpQty").oninput = getSelectedConfig;
  $("qtyMinus").onclick = () => {
    $("pdpQty").value = String(Math.max(1, Number($("pdpQty").value) - 1));
    getSelectedConfig();
  };
  $("qtyPlus").onclick = () => {
    $("pdpQty").value = String(Math.min(20, Number($("pdpQty").value) + 1));
    getSelectedConfig();
  };
  getSelectedConfig();

  function handleAdd(openAfter) {
    if (!product.inStock) return;
    const cfg = getSelectedConfig();
    addItemToCart({
      id: product.id,
      name: product.name,
      framePrice: product.price,
      shade: selectedShade.name,
      lensPrice: cfg.lensPrice,
      lensLabel: cfg.lensLabel,
      deliveryFee: cfg.deliveryFee,
      deliveryLabel: cfg.deliveryLabel,
      qty: cfg.qty
    });
    if ($("pdpToast")) {
      $("pdpToast").textContent = `Added ${product.name} (${selectedShade.name}) to cart.`;
    }
    if (openAfter) openCartDrawer();
  }

  $("addToCartBtn").onclick = () => handleAdd(false);
  $("buyNowBtn").onclick = () => handleAdd(true);
  if ($("mobileBuyBtn")) $("mobileBuyBtn").onclick = () => handleAdd(true);

  /* Related frames */
  const relGrid = $("relatedGrid");
  if (relGrid) {
    const others = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
    relGrid.innerHTML = others.map(p => `
      <article class="frame-card">
        <a class="card-link" href="./product.html?id=${encodeURIComponent(p.id)}">
          <img class="frame-thumb" src="${p.img}" alt="${p.name}" loading="lazy">
          <span class="eyebrow" style="margin:0">${p.categoryLabel}</span>
          <h3>${p.name}</h3>
          <div class="frame-price-row">
            <span class="frame-price">${formatINR(p.price)}</span>
            <span class="frame-note">View details →</span>
          </div>
        </a>
      </article>
    `).join("");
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
    window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(m), "_blank", "noopener");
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

/* Initial cart badge sync */
renderCart();
