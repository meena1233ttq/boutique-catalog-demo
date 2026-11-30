(function () {
  function makeOutfitArtwork(title, subtitle, bg1, bg2, accent) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + bg1 + '"/>' +
      '<stop offset="100%" stop-color="' + bg2 + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="600" height="420" fill="url(#g)"/>' +
      '<circle cx="300" cy="155" r="88" fill="none" stroke="' + accent + '" stroke-width="3" opacity="0.45"/>' +
      '<path d="M235 125 L365 125 L395 190 L355 205 L345 170 L345 315 L255 315 L255 170 L245 205 L205 190 Z" fill="' + accent + '" opacity="0.88"/>' +
      '<path d="M255 235 Q300 265 345 235" fill="none" stroke="#fff7ed" stroke-width="4" stroke-dasharray="7 5"/>' +
      '<text x="300" y="356" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="#2b211e">' + title + '</text>' +
      '<text x="300" y="384" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#5c4b45">' + subtitle + '</text>' +
      '</svg>';
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  const products = [
    {
      id: 1,
      name: "Kanchipuram Tissue Silk Saree",
      category: "silk",
      price: 6490,
      label: "SILK",
      colors: [
        { name: "Temple Gold", hex: "#d4af37" },
        { name: "Bridal Maroon", hex: "#7c2d36" },
        { name: "Emerald Green", hex: "#1f6e43" }
      ],
      desc: "Handwoven zari border with matching unstitched blouse piece.",
      fabric: "Pure Mulberry & Tissue Silk • Dry Clean Only • 6.2m with Blouse",
      img: makeOutfitArtwork("Tissue Silk Saree", "Zari Border & Blouse Piece", "#f8e8d8", "#edd2b9", "#7c2d36")
    },
    {
      id: 2,
      name: "Chanderi Handblock Kurti Set",
      category: "kurti",
      price: 1850,
      label: "KURTI",
      colors: [
        { name: "Sage Olive", hex: "#6f826a" },
        { name: "Rose Blush", hex: "#c97b84" },
        { name: "Indigo Blue", hex: "#2d4263" }
      ],
      desc: "Breathable cotton-silk straight kurta with contrast dupatta.",
      fabric: "Handloom Chanderi Silk Cotton • Cotton Lining Included",
      img: makeOutfitArtwork("Handblock Kurti Set", "Straight Kurta & Dupatta", "#e6efe4", "#cfe0cc", "#3f5e45")
    },
    {
      id: 3,
      name: "Bridal Maggam & Aari Blouse",
      category: "bridal",
      price: 3200,
      label: "BRIDAL",
      colors: [
        { name: "Crimson Red", hex: "#9b2226" },
        { name: "Peacock Teal", hex: "#1b5e63" },
        { name: "Antique Gold", hex: "#b88958" }
      ],
      desc: "Custom-fitted bridal embroidery work tailored to your measurements.",
      fabric: "Raw Silk Base • Handcrafted Zardosi, Beads & Thread Work",
      img: makeOutfitArtwork("Aari & Maggam Blouse", "Custom Bridal Embroidery", "#fae3e8", "#f0c7d1", "#8c1d34")
    },
    {
      id: 4,
      name: "Banarasi Organza Festive Dupatta Set",
      category: "silk",
      price: 2790,
      label: "FESTIVE",
      colors: [
        { name: "Peach Sand", hex: "#dfb093" },
        { name: "Lavender Mist", hex: "#9d8bb8" }
      ],
      desc: "Lightweight festive suit set with delicate floral weaving.",
      fabric: "Sheer Silk Organza • Scalloped Zari Border",
      img: makeOutfitArtwork("Organza Festive Set", "Floral Weave & Zari Border", "#f5e9df", "#e7d2c2", "#9c5a3c")
    },
    {
      id: 5,
      name: "Mulmul Everyday Floral Anarkali",
      category: "kurti",
      price: 1490,
      label: "DAILY",
      colors: [
        { name: "Powder Blue", hex: "#7ba0b8" },
        { name: "Mustard Ochre", hex: "#c88d32" }
      ],
      desc: "Soft flared daily wear with side pocket detailing.",
      fabric: "100% Pure Jaipur Mulmul Cotton • Pre-washed & Soft",
      img: makeOutfitArtwork("Mulmul Floral Anarkali", "Soft Cotton • Everyday Wear", "#e3eef5", "#cbe0ee", "#345d7a")
    },
    {
      id: 6,
      name: "Custom Lehenga & Blouse Styling",
      category: "bridal",
      price: 5500,
      label: "CUSTOM",
      colors: [
        { name: "Wine Berry", hex: "#6a2438" },
        { name: "Champagne", hex: "#d6bea2" }
      ],
      desc: "Made-to-order festive lehenga with personalized blouse design.",
      fabric: "Tussar & Georgette Options • Can-can & Custom Fit Included",
      img: makeOutfitArtwork("Festive Lehenga Styling", "Custom Fit & Blouse Design", "#f3e4ec", "#e4c8d8", "#6a2438")
    }
  ];

  const selectedColors = {};
  products.forEach(function (p) {
    selectedColors[p.id] = p.colors[0].name;
  });

  let currentCategory = "all";
  let cart = [];
  try {
    const saved = localStorage.getItem("aaranya_shortlist");
    if (saved) cart = JSON.parse(saved);
  } catch (err) {
    cart = [];
  }

  const grid = document.getElementById("productGrid");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const filterBar = document.getElementById("filterBar");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const quickBackdrop = document.getElementById("quickBackdrop");
  const toastEl = document.getElementById("toastMsg");
  const estStyle = document.getElementById("estStyle");
  const estSpeed = document.getElementById("estSpeed");

  function saveCart() {
    try {
      localStorage.setItem("aaranya_shortlist", JSON.stringify(cart));
    } catch (err) {}
  }

  function formatINR(num) {
    return "₹" + Number(num).toLocaleString("en-IN");
  }

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add("show");
    setTimeout(function () {
      toastEl.classList.remove("show");
    }, 1800);
  }

  function updateEstimator() {
    if (!estStyle || !estSpeed) return;
    const total = Number(estStyle.value) + Number(estSpeed.value);
    document.getElementById("estTotalText").textContent = formatINR(total);
  }

  function applyFilters() {
    const query = (searchInput.value || "").toLowerCase().trim();
    const sort = sortSelect.value;

    let list = products.filter(function (p) {
      const matchCat = currentCategory === "all" || p.category === currentCategory;
      const matchText =
        p.name.toLowerCase().indexOf(query) !== -1 ||
        p.desc.toLowerCase().indexOf(query) !== -1;
      return matchCat && matchText;
    });

    if (sort === "low") list.sort(function (a, b) { return a.price - b.price; });
    if (sort === "high") list.sort(function (a, b) { return b.price - a.price; });

    renderProducts(list);
  }

  function renderProducts(list) {
    if (!list.length) {
      grid.innerHTML = '<p class="empty-grid-msg">No outfits match your filter or search.</p>';
      return;
    }

    grid.innerHTML = list
      .map(function (p) {
        const activeShade = selectedColors[p.id];
        const swatchesHtml = p.colors
          .map(function (c) {
            const cls = c.name === activeShade ? "swatch-dot selected" : "swatch-dot";
            return (
              '<button type="button" class="' + cls + '" style="background:' + c.hex + '" ' +
              'data-action="swatch" data-id="' + p.id + '" data-color="' + c.name + '" ' +
              'title="' + c.name + '"></button>'
            );
          })
          .join("");

        return (
          '<div class="card">' +
            "<div>" +
              '<div class="img-wrap" data-action="quick" data-id="' + p.id + '">' +
                '<img src="' + p.img + '" alt="' + p.name + '" />' +
                '<span class="quick-pill">Quick View</span>' +
              "</div>" +
              '<div class="card-body">' +
                '<span class="tag">' + p.category + "</span>" +
                '<h3 data-action="quick" data-id="' + p.id + '">' + p.name + "</h3>" +
                "<p>" + p.desc + "</p>" +
                '<div class="swatch-row">' +
                  swatchesHtml +
                  '<span class="swatch-label" id="shade-label-' + p.id + '">' + activeShade + "</span>" +
                "</div>" +
              "</div>" +
            "</div>" +
            '<div class="card-body card-body-actions">' +
              '<div class="price-row">' +
                '<span class="price">' + formatINR(p.price) + "</span>" +
                '<select class="size-select" id="size-' + p.id + '">' +
                  '<option value="S">Size: S</option>' +
                  '<option value="M" selected>Size: M</option>' +
                  '<option value="L">Size: L</option>' +
                  '<option value="XL">Size: XL</option>' +
                  '<option value="Custom">Custom Fit</option>' +
                "</select>" +
              "</div>" +
              '<button type="button" class="add-btn" data-action="add" data-id="' + p.id + '">+ Add to Shortlist</button>' +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function openQuickModal(id) {
    const p = products.find(function (item) { return item.id === id; });
    if (!p) return;
    const sizeEl = document.getElementById("size-" + id);
    const chosenSize = sizeEl ? sizeEl.value : "M";
    document.getElementById("qvImg").src = p.img;
    document.getElementById("qvTag").textContent = p.category + " • " + selectedColors[p.id] + " • " + chosenSize;
    document.getElementById("qvTitle").textContent = p.name;
    document.getElementById("qvDesc").textContent = p.desc;
    document.getElementById("qvFabric").innerHTML = "<strong>Fabric &amp; Care:</strong> " + p.fabric;
    document.getElementById("qvPrice").textContent = formatINR(p.price);
    quickBackdrop.classList.add("open");
  }

  function addToCart(id) {
    const item = products.find(function (p) { return p.id === id; });
    if (!item) return;
    const sizeEl = document.getElementById("size-" + id);
    const size = sizeEl ? sizeEl.value : "M";
    const shade = selectedColors[id] || item.colors[0].name;

    const existing = cart.find(function (c) {
      return c.id === id && c.size === size && c.shade === shade;
    });

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        size: size,
        shade: shade,
        qty: 1,
        uid: String(Date.now()) + "-" + String(Math.random())
      });
    }
    saveCart();
    updateCartUI();
    showToast("Added " + item.name + " (" + shade + ")");
  }

  function changeQty(uid, delta) {
    const target = cart.find(function (c) { return c.uid === uid; });
    if (!target) return;
    target.qty += delta;
    if (target.qty <= 0) {
      cart = cart.filter(function (c) { return c.uid !== uid; });
    }
    saveCart();
    updateCartUI();
  }

  function updateCartUI() {
    const totalCount = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    document.getElementById("cartCount").textContent = String(totalCount);

    const listEl = document.getElementById("cartList");
    if (!cart.length) {
      listEl.innerHTML = '<p class="empty-cart-msg">No outfits shortlisted yet. Tap "+ Add to Shortlist" on any piece.</p>';
      document.getElementById("cartTotal").textContent = "₹0";
      return;
    }

    let total = 0;
    listEl.innerHTML = cart
      .map(function (item) {
        total += item.price * item.qty;
        return (
          '<div class="cart-item">' +
            "<div>" +
              "<strong>" + item.name + "</strong><br/>" +
              '<small class="cart-item-meta">' + item.shade + " • " + item.size + " • " + formatINR(item.price) + "</small>" +
              '<div class="qty-box">' +
                '<button type="button" class="qty-btn" data-qty="-1" data-uid="' + item.uid + '">-</button>' +
                "<span>" + item.qty + "</span>" +
                '<button type="button" class="qty-btn" data-qty="1" data-uid="' + item.uid + '">+</button>' +
              "</div>" +
            "</div>" +
            '<button type="button" class="remove-btn" data-remove="1" data-uid="' + item.uid + '">Remove</button>' +
          "</div>"
        );
      })
      .join("");
    document.getElementById("cartTotal").textContent = formatINR(total);
  }

  filterBar.addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentCategory = btn.getAttribute("data-cat");
    filterBar.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    applyFilters();
  });

  grid.addEventListener("click", function (e) {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const action = target.getAttribute("data-action");
    const id = Number(target.getAttribute("data-id"));

    if (action === "swatch") {
      const colorName = target.getAttribute("data-color");
      selectedColors[id] = colorName;
      applyFilters();
    } else if (action === "add") {
      addToCart(id);
    } else if (action === "quick") {
      openQuickModal(id);
    }
  });

  document.getElementById("cartList").addEventListener("click", function (e) {
    const qtyBtn = e.target.closest("[data-qty]");
    if (qtyBtn) {
      changeQty(qtyBtn.getAttribute("data-uid"), Number(qtyBtn.getAttribute("data-qty")));
      return;
    }
    const remBtn = e.target.closest("[data-remove]");
    if (remBtn) {
      const uid = remBtn.getAttribute("data-uid");
      cart = cart.filter(function (item) { return item.uid !== uid; });
      saveCart();
      updateCartUI();
    }
  });

  searchInput.addEventListener("input", applyFilters);
  sortSelect.addEventListener("change", applyFilters);
  if (estStyle) estStyle.addEventListener("change", updateEstimator);
  if (estSpeed) estSpeed.addEventListener("change", updateEstimator);

  document.getElementById("openCartBtn").addEventListener("click", function () {
    drawerBackdrop.classList.add("open");
  });
  document.getElementById("closeDrawerBtn").addEventListener("click", function () {
    drawerBackdrop.classList.remove("open");
  });
  drawerBackdrop.addEventListener("click", function (e) {
    if (e.target === drawerBackdrop) drawerBackdrop.classList.remove("open");
  });

  document.getElementById("closeQuickBtn").addEventListener("click", function () {
    quickBackdrop.classList.remove("open");
  });
  quickBackdrop.addEventListener("click", function (e) {
    if (e.target === quickBackdrop) quickBackdrop.classList.remove("open");
  });

  document.getElementById("sendWaBtn").addEventListener("click", function () {
    if (!cart.length) {
      alert("Please shortlist at least one item first.");
      return;
    }
    const summary = cart
      .map(function (i, idx) {
        return idx + 1 + ". " + i.name + " [" + i.shade + ", " + i.size + "] x" + i.qty + " - ₹" + (i.price * i.qty);
      })
      .join("%0A");
    const msg = "Hi Aaranya Boutique! I'd like to order/enquire about:%0A" + summary;
    window.open("https://wa.me/919000000000?text=" + msg, "_blank");
  });

  document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const styleText = estStyle ? estStyle.options[estStyle.selectedIndex].text : "Custom Outfit";
    const estTotal = document.getElementById("estTotalText") ? document.getElementById("estTotalText").textContent : "";
    document.getElementById("bookingStatus").textContent =
      "Thank you, " + name + "! Booking request received for " + styleText + (estTotal ? " (Est. " + estTotal + ")" : "") + ". We will confirm on WhatsApp shortly.";
    e.target.reset();
    updateEstimator();
  });

  updateEstimator();
  applyFilters();
  updateCartUI();
})();
      
