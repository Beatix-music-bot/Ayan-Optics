const PHONE = "919064741156";
const CART_KEY = "ayan_optics_cart_v1";
const $ = id => document.getElementById(id);
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const formatINR = n => "₹" + Number(n || 0).toLocaleString("en-IN");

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
    offer: "Buy with Blue-Cut lenses & save extra ₹200 on orders ₹1,499+",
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

/* Index carousel */
const rail = $("rail");

const go = direction => {
  if (!rail || !rail.firstElementChild) return;

  rail.scrollBy({
    left: direction * (rail.firstElementChild.offsetWidth + 16),
    behavior: reduce() ? "auto" : "smooth"
  });
};

if ($("prev")) $("prev").onclick = () => go(-1);
if ($("next")) $("next").onclick = () => go(1);

/* Cart helpers */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {}

  renderCart();
}

function clearCart() {
  try {
    localStorage.removeItem(CART_KEY);
  } catch {}

  renderCart();
}

function addItemToCart(item) {
  const cart = loadCart();
  const qty = Math.max(1, Math.min(999, Number(item.qty) || 1));
  const key = [item.id, item.shade, item.lensLabel, item.deliveryLabel].join("|");
  const existing = cart.find(x => x.key === key);

  if (existing) {
    existing.qty = Math.min(999, (Number(existing.qty) || 0) + qty);
  } else {
    cart.push({ ...item, qty, key });
  }

  saveCart(cart);
}

/* Cart calculations */
function calcCartTotals(cart) {
  const subtotal = cart.reduce((sum, item) =>
    sum + ((Number(item.framePrice) || 0) + (Number(item.lensPrice) || 0)) *
    Math.max(1, Number(item.qty) || 1), 0);

  const deliveryFee = cart.reduce((max, item) =>
    Math.max(max, Number(item.deliveryFee) || 0), 0);

  const deliveryTotal = subtotal >= 999 ? 0 : deliveryFee;
  const discount = subtotal >= 1499 ? 200 : 0;

  return {
    subtotal,
    deliveryTotal,
    discount,
    grandTotal: Math.max(0, subtotal + deliveryTotal - discount)
  };
}

/* Render cart */
function renderCart() {
  const cart = loadCart();

  const totalCount = cart.reduce(
    (sum, item) => sum + (Number(item.qty) || 0),
    0
  );

  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = String(totalCount);
  });

  const itemsBox = $("cartItems");
  const sumBox = $("cartSummary");
  const formBox = $("checkoutForm");

  if (!itemsBox || !sumBox || !formBox) return;

  if (!cart.length) {
    itemsBox.innerHTML =
      '<p class="sub">Your cart is empty. Browse our frames and pick your favorite shade and lens package.</p>' +
      '<a class="btn pri" href="./frames.html">Browse Frames</a>';

    sumBox.innerHTML = "";
    formBox.style.display = "none";
    return;
  }

  formBox.style.display = "grid";

  itemsBox.innerHTML = cart.map((item, idx) => {
    const linePrice =
      ((Number(item.framePrice) || 0) +
      (Number(item.lensPrice) || 0)) *
      (Number(item.qty) || 1);

    return (
      '<div class="cart-item">' +
        '<div class="cart-item-top">' +
          '<span>' + escapeHTML(item.name) + ' × ' + item.qty + '</span>' +
          '<span>' + formatINR(linePrice) + '</span>' +
        '</div>' +
        '<div class="cart-item-meta">Shade: ' + escapeHTML(item.shade) + '</div>' +
        '<div class="cart-item-meta">Lens: ' + escapeHTML(item.lensLabel) + ' (+' + formatINR(item.lensPrice) + ')</div>' +
        '<div class="cart-item-meta">Delivery: ' + escapeHTML(item.deliveryLabel) + '</div>' +
        '<div class="cart-item-actions">' +
          '<span class="mono">Unit: ' + formatINR((Number(item.framePrice) || 0) + (Number(item.lensPrice) || 0)) + '</span>' +
          '<button type="button" class="rm-btn" data-remove-idx="' + idx + '">Remove</button>' +
        '</div>' +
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

  const totals = calcCartTotals(cart);

  sumBox.innerHTML =
    '<div class="sum-row"><span>Frames &amp; Lenses Subtotal</span><span>' + formatINR(totals.subtotal) + '</span></div>' +
    '<div class="sum-row"><span>Delivery Charges</span><span>' + (totals.deliveryTotal === 0 ? "FREE" : formatINR(totals.deliveryTotal)) + '</span></div>' +
    (totals.discount > 0
      ? '<div class="sum-row" style="color:var(--ok)"><span>Offer Applied (AYAN200)</span><span>− ' + formatINR(totals.discount) + '</span></div>'
      : '') +
    '<div class="sum-row total"><span>Total Payable</span><span>' + formatINR(totals.grandTotal) + '</span></div>';
}

/* Escape user/product text before inserting into HTML */
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

/* Cart drawer */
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

/* WhatsApp checkout */
if ($("checkoutForm")) {
  $("checkoutForm").onsubmit = event => {
    event.preventDefault();

    const cart = loadCart();
    if (!cart.length) return;

    const name = $("custName")?.value.trim() || "";
    const phone = $("custPhone")?.value.trim() || "";
    const addressInput = $("custAddress")?.value.trim() || "";
    const note = $("custNote")?.value.trim() || "";

    if (!name || !phone || !addressInput) {
      alert("Please enter your name, contact number and address/pickup preference.");
      return;
    }

    const digits = phone.replace(/\D/g, "");

    if (digits.length < 10 || digits.length > 15) {
      alert("Please enter a valid phone number.");
      return;
    }

    const pickup = /store\s*pickup|pickup|pick-up|collect\s*at\s*store/i.test(addressInput);
    const pickupAddress = "Dangipara More, Siliguri, West Bengal – 734005";
    const totals = calcCartTotals(cart);

    const dateParts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());

    const mm = dateParts.find(x => x.type === "month").value;
    const dd = dateParts.find(x => x.type === "day").value;
    const suffix = Math.random().toString(36).slice(2, 5).toUpperCase();
    const orderRef = "AO-" + mm + dd + "-" + suffix;

    const frameTotal = cart.reduce(
      (sum, item) => sum + (Number(item.framePrice) || 0) * item.qty,
      0
    );

    const lensTotal = cart.reduce(
      (sum, item) => sum + (Number(item.lensPrice) || 0) * item.qty,
      0
    );

    const items = cart.map((item, i) => {
      const qty = Math.max(1, Number(item.qty) || 1);
      const lineTotal =
        ((Number(item.framePrice) || 0) +
        (Number(item.lensPrice) || 0)) * qty;

      return (
        (i + 1) + ". " + item.name + " × " + qty + " = " + formatINR(lineTotal) +
        "\n   Shade: " + item.shade +
        "\n   Lens: " + item.lensLabel +
        "\n   Unit frame: " + formatINR(item.framePrice) +
        "\n   Unit lens: " + formatINR(item.lensPrice)
      );
    }).join("\n\n");

    const lines = [
      "Order Ref: " + orderRef,
      "*New order – Ayan Optics*",
      "",
      items,
      "",
      "Frames total: " + formatINR(frameTotal),
      "Lenses total: " + formatINR(lensTotal),
      "Subtotal: " + formatINR(totals.subtotal),
      "Delivery: " + (totals.deliveryTotal === 0 ? "FREE" : formatINR(totals.deliveryTotal)),
      totals.discount ? "Discount: -" + formatINR(totals.discount) : "",
      "*Grand Total: " + formatINR(totals.grandTotal) + "*",
      "",
      pickup ? "Store pickup (" + pickupAddress + ")" : "Delivery address: " + addressInput,
      "Name: " + name,
      "Mobile: " + phone,
      note ? "Note: " + note : ""
    ].filter(Boolean).join("\n");

    const waUrl =
      "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(lines);

    const waWindow = window.open(waUrl, "_blank");

    if (!waWindow) {
      alert("WhatsApp could not open. Please allow pop-ups and try again.");
      return;
    }

    // Cart is retained until the customer actually sends the WhatsApp order.
    alert("WhatsApp opened with your order. Please send the message there to confirm.");
  };
}

/* Frames page filtering */
const filterBtns = document.querySelectorAll(".filter-btn");
const frameCards = document.querySelectorAll(".frame-card[data-category]");

function applyFilter(category) {
  filterBtns.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === category);
  });

  frameCards.forEach(card => {
    card.style.display =
      category === "all" || card.dataset.category === category
        ? ""
        : "none";
  });
}

if (filterBtns.length && frameCards.length) {
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("cat") || "all";

  applyFilter(initialCat);

  filterBtns.forEach(btn => {
    btn.onclick = () => applyFilter(btn.dataset.filter);
  });
}

/* Product detail page */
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

  $("pdpSpecs").innerHTML =
    "<div><dt>Material</dt><dd>" + escapeHTML(product.material) + "</dd></div>" +
    "<div><dt>Rim Style</dt><dd>" + escapeHTML(product.rim) + "</dd></div>" +
    "<div><dt>Weight</dt><dd>" + escapeHTML(product.weight) + "</dd></div>";

  function applyAngle(degrees) {
    angle = ((degrees + 180) % 360 + 360) % 360 - 180;

    const radians = (angle * Math.PI) / 180;
    const skewY = Math.sin(radians) * 4;

    imgEl.style.transform =
      "perspective(700px) rotateY(" + angle + "deg) skewY(" + skewY + "deg)";

    if ($("angleSlider")) $("angleSlider").value = String(Math.round(angle));

    if ($("angleLabel")) {
      $("angleLabel").textContent =
        "360° View · " + Math.round(angle) + "° (Drag or slide to spin)";
    }
  }

  const slider = $("angleSlider");
  if (slider) slider.oninput = () => applyAngle(Number(slider.value));

  const viewer = $("viewer360");
  let dragging = false;
  let startX = 0;
  let startAngle = 0;

  if (viewer) {
    viewer.onpointerdown = event => {
      dragging = true;
      startX = event.clientX;
      startAngle = angle;

      if (viewer.setPointerCapture) {
        viewer.setPointerCapture(event.pointerId);
      }
    };

    viewer.onpointermove = event => {
      if (!dragging) return;
      applyAngle(startAngle + (event.clientX - startX) * 0.6);
    };

    viewer.onpointerup = () => dragging = false;
    viewer.onpointercancel = () => dragging = false;
    viewer.onlostpointercapture = () => dragging = false;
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

        if ($("autoSpinBtn")) {
          $("autoSpinBtn").classList.remove("active");
          $("autoSpinBtn").textContent = "Auto 360° Spin";
        }
      }

      applyAngle(0);
    };
  }

  const swatchBox = $("shadeSwatches");

  function renderSwatches() {
    $("selectedShadeName").textContent = selectedShade.name;
    imgEl.style.filter = selectedShade.filter;

    swatchBox.innerHTML = product.shades.map((shade, idx) =>
      '<button type="button" class="swatch-btn ' +
      (shade.name === selectedShade.name ? "active" : "") +
      '" data-shade-idx="' + idx + '">' +
        '<span class="shade-dot" style="background:' + shade.color + '"></span>' +
        '<span>' + escapeHTML(shade.name) + '</span>' +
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

  function getSelectedConfig() {
    const lensInput = document.querySelector('input[name="lensPkg"]:checked');
    const deliveryInput = document.querySelector('input[name="deliveryOpt"]:checked');

    const qtyInput = $("pdpQty");
    const qty = Math.max(1, Math.min(999, Number(qtyInput.value) || 1));

    qtyInput.value = String(qty);

    const lensPrice = lensInput ? Number(lensInput.value) : 0;
    const lensLabel = lensInput ? lensInput.dataset.label : "Frame Only";

    const rawDelivery = deliveryInput ? Number(deliveryInput.value) : 0;
    const deliveryLabel = deliveryInput ? deliveryInput.dataset.label : "Store Pickup";

    const subtotal = (product.price + lensPrice) * qty;
    const deliveryFee = subtotal >= 999 ? 0 : rawDelivery;
    const discount = subtotal >= 1499 ? 200 : 0;
    const total = Math.max(0, subtotal + deliveryFee - discount);

    if ($("stdShipFee")) {
      $("stdShipFee").textContent = subtotal >= 999 ? "FREE" : "+ ₹60";
    }

    $("pdpTotalPrice").textContent = formatINR(total);

    return {
      qty,
      lensPrice,
      lensLabel,
      deliveryFee,
      deliveryLabel,
      subtotal,
      discount,
      total
    };
  }

  document.querySelectorAll(
    'input[name="lensPkg"], input[name="deliveryOpt"]'
  ).forEach(input => {
    input.onchange = getSelectedConfig;
  });

  $("pdpQty").oninput = getSelectedConfig;

  if ($("qtyMinus")) {
    $("qtyMinus").onclick = () => {
      $("pdpQty").value =
        String(Math.max(1, Number($("pdpQty").value) - 1));

      getSelectedConfig();
    };
  }

  if ($("qtyPlus")) {
    $("qtyPlus").onclick = () => {
      $("pdpQty").value =
        String(Math.min(999, Number($("pdpQty").value) + 1));

      getSelectedConfig();
    };
  }

  getSelectedConfig();

  function handleAdd(openAfter) {
    if (!product.inStock) return;

    const config = getSelectedConfig();

    addItemToCart({
      id: product.id,
      name: product.name,
      framePrice: product.price,
      shade: selectedShade.name,
      lensPrice: config.lensPrice,
      lensLabel: config.lensLabel,
      deliveryFee: config.deliveryFee,
      deliveryLabel: config.deliveryLabel,
      qty: config.qty
    });

    if ($("pdpToast")) {
      $("pdpToast").textContent =
        "Added " + product.name + " (" + selectedShade.name + ") to cart.";
    }

    if (openAfter) openCartDrawer();
  }

  if ($("addToCartBtn")) {
    $("addToCartBtn").onclick = () => handleAdd(false);
  }

  if ($("buyNowBtn")) {
    $("buyNowBtn").onclick = () => handleAdd(true);
  }

  if ($("mobileBuyBtn")) {
    $("mobileBuyBtn").onclick = () => handleAdd(true);
  }

  const relatedGrid = $("relatedGrid");

  if (relatedGrid) {
    const others = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

    relatedGrid.innerHTML = others.map(p =>
      '<article class="frame-card">' +
        '<a class="card-link" href="./product.html?id=' + encodeURIComponent(p.id) + '">' +
          '<img class="frame-thumb" src="' + p.img + '" alt="' + escapeHTML(p.name) + '" loading="lazy">' +
          '<span class="eyebrow" style="margin:0">' + escapeHTML(p.categoryLabel) + '</span>' +
          '<h3>' + escapeHTML(p.name) + '</h3>' +
          '<div class="frame-price-row">' +
            '<span class="frame-price">' + formatINR(p.price) + '</span>' +
            '<span class="frame-note">View details →</span>' +
          '</div>' +
        '</a>' +
      '</article>'
    ).join("");
  }
}

/* Visit helper */
const val = name => {
  const checked = document.querySelector(
    'input[name="' + name + '"]:checked'
  );

  return checked ? checked.value : "";
};

function msg() {
  const why = val("why");
  const when = val("when");
  const nameInput = $("bn");
  const name = nameInput ? nameInput.value.trim() : "";

  if (!why || !when) return "";

  return [
    "Hi Ayan Optics, I’d like to visit.",
    "Requirement: " + why,
    "Preferred time: " + when,
    name ? "Name: " + name : ""
  ].filter(Boolean).join("\n");
}

function upd() {
  const preview = $("pv");
  const send = $("send");

  if (!preview || !send) return;

  const message = msg();

  preview.textContent =
    message ||
    "Your message will appear here once you choose a requirement and a time.";

  send.disabled = !message;
}

document.querySelectorAll('input[name="why"], input[name="when"]').forEach(input => {
  input.onchange = upd;
});

if ($("bn")) $("bn").oninput = upd;

if ($("send")) {
  $("send").onclick = () => {
    const message = msg();
    if (!message) return;

    window.open(
      "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message),
      "_blank",
      "noopener"
    );
  };
}

/* Shop open / closed status */
function nowMin() {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23"
    }).formatToParts(new Date());

    const get = type => +parts.find(part => part.type === type).value;

    return get("hour") * 60 + get("minute");
  } catch {
    const date = new Date();
    return date.getHours() * 60 + date.getMinutes();
  }
}

function status() {
  const minutes = nowMin();
  const opening = 540;
  const closing = 1320;

  let state;
  let text;

  if (minutes >= opening && minutes < closing) {
    state = closing - minutes <= 60 ? "soon" : "open";

    text =
      (state === "soon" ? "Closing soon" : "Open now") +
      " · closes at 10:00 pm";
  } else {
    state = "closed";

    text = minutes < opening
      ? "Closed · opens today at 9:00 am"
      : "Closed · opens tomorrow at 9:00 am";
  }

  document.querySelectorAll("[data-status]").forEach(element => {
    element.textContent = text;
    element.dataset.state = state;
  });
}

status();
setInterval(status, 60000);

/* Copy address / phone */
let copyTimer;

document.querySelectorAll("[data-copy]").forEach(button => {
  button.onclick = async () => {
    const text = button.dataset.copy;
    let success = false;

    try {
      await navigator.clipboard.writeText(text);
      success = true;
    } catch {
      try {
        const textarea = document.createElement("textarea");

        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.cssText = "position:fixed;opacity:0";

        document.body.appendChild(textarea);
        textarea.select();

        success = document.execCommand("copy");
        textarea.remove();
      } catch {}
    }

    const feedback = $("cpy");
    if (!feedback) return;

    feedback.textContent = success
      ? button.dataset.what + " copied."
      : "Could not copy automatically. Please copy: " + text;

    clearTimeout(copyTimer);

    copyTimer = setTimeout(() => {
      feedback.textContent = "";
    }, 4000);
  };
});

renderCart();
