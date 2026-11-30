(function () {
  const products = [
    {
      id: 1,
      name: "Kanchipuram Heritage Silk Saree",
      category: "silk",
      price: 6490,
      colors: [
        { name: "Emerald & Coral", hex: "#2f6b4f" },
        { name: "Temple Gold", hex: "#d4af37" },
        { name: "Bridal Maroon", hex: "#7c2d36" }
      ],
      desc: "Handwoven silk saree with rich zari border and contrast blouse styling.",
      fabric: "Pure Silk Blend • Dry Clean Only • 6.2m with Blouse Piece",
      img: "images/Silk1.jpeg"
    },
    {
      id: 2,
      name: "Pastel Zari Tissue Silk Saree",
      category: "silk",
      price: 4950,
      colors: [
        { name: "Ivory Gold", hex: "#e3cfa8" },
        { name: "Peach Sand", hex: "#dfb093" }
      ],
      desc: "Delicate festive weave paired with traditional bangle and jewelry styling.",
      fabric: "Tissue Silk • Zari Accent Border • Dry Clean Recommended",
      img: "images/Silk2.jpeg"
    },
    {
      id: 3,
      name: "Royal Wine Silk Drape Saree",
      category: "silk",
      price: 5890,
      colors: [
        { name: "Wine Berry", hex: "#6a2438" },
        { name: "Rose Blush", hex: "#c97b84" }
      ],
      desc: "Graceful festive silk saree with subtle sheen for receptions and family events.",
      fabric: "Soft Silk • Lightweight Drape • Unstitched Blouse Included",
      img: "images/Silk3.jpeg"
    },
    {
      id: 4,
      name: "Classic Festive Silk Saree",
      category: "silk",
      price: 6150,
      colors: [
        { name: "Forest & Rust", hex: "#355e49" },
        { name: "Temple Gold", hex: "#d4af37" }
      ],
      desc: "Traditional silk saree designed for auspicious celebrations and festive gatherings.",
      fabric: "Handloom Silk • Rich Pallu & Border • Blouse Piece Included",
      img: "images/Silk4.jpeg"
    },
    {
      id: 5,
      name: "Indigo Woven Ethnic Kurti",
      category: "kurti",
      price: 1650,
      colors: [
        { name: "Indigo Blue", hex: "#2d4263" },
        { name: "Sage Olive", hex: "#6f826a" }
      ],
      desc: "Comfortable everyday and office ethnic kurti with clean straight silhouette.",
      fabric: "Breathable Cotton Blend • Soft Inner Finish",
      img: "images/Kurti1.jpeg"
    },
    {
      id: 6,
      name: "Mint Pastel Straight Kurti Set",
      category: "kurti",
      price: 1790,
      colors: [
        { name: "Mint Sage", hex: "#94b5a3" },
        { name: "Champagne", hex: "#d6bea2" }
      ],
      desc: "Fresh daytime kurti ideal for family gatherings, college, and festive mornings.",
      fabric: "Cotton Silk • Easy Care • Comfortable Fit",
      img: "images/Kurti2.jpeg"
    },
    {
      id: 7,
      name: "Ivory Classic Ethnic Kurti",
      category: "kurti",
      price: 1590,
      colors: [
        { name: "Pearl Ivory", hex: "#ebe4d8" },
        { name: "Mustard Ochre", hex: "#c88d32" }
      ],
      desc: "Timeless light-toned kurti that pairs easily with contrasting dupattas.",
      fabric: "Soft Cotton • Breathable Weave • All-Day Comfort",
      img: "images/Kurti3.jpeg"
    },
    {
      id: 8,
      name: "Festive Printed Heritage Kurti",
      category: "kurti",
      price: 1850,
      colors: [
        { name: "Crimson & Charcoal", hex: "#8c2732" },
        { name: "Peacock Teal", hex: "#1b5e63" }
      ],
      desc: "Vibrant patterned kurti tailored for effortless festive and casual styling.",
      fabric: "Handloom-Inspired Cotton • Colorfast Print",
      img: "images/Kurti4.jpeg"
    },
    {
      id: 9,
      name: "Plum Motif Festive Kurti",
      category: "kurti",
      price: 1950,
      colors: [
        { name: "Deep Plum", hex: "#5a2a4c" },
        { name: "Lavender Mist", hex: "#9d8bb8" }
      ],
      desc: "Rich motif kurti with tailored neckline for evening outings and celebrations.",
      fabric: "Soft Cotton Silk • Tailored Silhouette",
      img: "images/Kurti5.jpeg"
    },
    {
      id: 10,
      name: "Bridal Heritage Silk Ensemble",
      category: "bridal",
      price: 15200,
      colors: [
        { name: "Bridal Maroon", hex: "#7c2d36" },
        { name: "Antique Gold", hex: "#b88958" }
      ],
      desc: "Signature bridal ensemble crafted for wedding ceremonies and grand receptions.",
      fabric: "Heavy Bridal Silk • Custom Blouse & Fitting Support",
      img: "images/Bridal1.jpeg"
    },
    {
      id: 11,
      name: "Royal Violet Bridal Look",
      category: "bridal",
      price: 12800,
      colors: [
        { name: "Royal Violet", hex: "#542e63" },
        { name: "Bridal Maroon", hex: "#7c2d36" }
      ],
      desc: "Statement bridal attire crafted for wedding ceremonies and evening functions.",
      fabric: "Heavy Silk • Custom Measurements Available",
      img: "images/Bridal2.jpeg"
    },
    {
      id: 12,
      name: "Bridal Crimson & Gold Ensemble",
      category: "bridal",
      price: 14500,
      colors: [
        { name: "Crimson Red", hex: "#9b2226" },
        { name: "Antique Gold", hex: "#b88958" }
      ],
      desc: "Traditional bridal look with rich gold jewelry styling and festive detailing.",
      fabric: "Bridal Silk • Custom Blouse & Fitting Support",
      img: "images/Bridal3.jpeg"
    },
    {
      id: 13,
      name: "Festive Coral Bridal Outfit",
      category: "bridal",
      price: 11200,
      colors: [
        { name: "Coral Vermilion", hex: "#c94c38" },
        { name: "Temple Gold", hex: "#d4af37" }
      ],
      desc: "Bright celebratory bridal styling ideal for muhurtham, mehendi, or sangeet.",
      fabric: "Silk & Embroidered Detailing • Custom Tailoring",
      img: "images/Bridal4.jpeg"
    },
    {
      id: 14,
      name: "Custom Festive Lehenga Set",
      category: "lehenga",
      price: 8900,
      colors: [
        { name: "Wine Berry", hex: "#6a2438" },
        { name: "Antique Gold", hex: "#b88958" }
      ],
      desc: "Festive lehenga set with personalized blouse and dupatta styling options.",
      fabric: "Silk & Embroidered Work • Custom Fit Available",
      img: "images/Lehanga1.jpeg"
    },
    {
      id: 15,
      name: "Embroidered Bridal Lehenga",
      category: "lehenga",
      price: 11900,
      colors: [
        { name: "Rosewood & Gold", hex: "#7d3848" },
        { name: "Champagne", hex: "#d6bea2" }
      ],
      desc: "Detailed lehenga set suited for sangeet, engagement, and festive evenings.",
      fabric: "Silk & Threadwork • Custom Tailoring Option",
      img: "images/Lehanga2.jpeg"
    },
    {
      id: 16,
      name: "Crimson Grand Lehenga Choli",
      category: "lehenga",
      price: 13500,
      colors: [
        { name: "Crimson Red", hex: "#9b2226" },
        { name: "Temple Gold", hex: "#d4af37" }
      ],
      desc: "Rich crimson lehenga ensemble with statement drape and festive finish.",
      fabric: "Bridal Silk Blend • Custom Measurements",
      img: "images/Lehanga3.jpeg"
    },
    {
      id: 17,
      name: "Ivory Gold Festive Lehenga",
      category: "lehenga",
      price: 9800,
      colors: [
        { name: "Ivory Gold", hex: "#e3cfa8" },
        { name: "Champagne", hex: "#d6bea2" }
      ],
      desc: "Elegant light-toned lehenga with subtle shimmer for daytime or reception events.",
      fabric: "Georgette & Silk Mix • Custom Fit Available",
      img: "images/Lehanga4.jpeg"
    },
    {
      id: 18,
      name: "Designer Blouse & Lehenga Pair",
      category: "lehenga",
      price: 10400,
      colors: [
        { name: "Deep Maroon", hex: "#641e28" },
        { name: "Antique Gold", hex: "#b88958" }
      ],
      desc: "Tailored blouse and lehenga styling designed for wedding celebrations.",
      fabric: "Embroidered Silk • Custom Neck & Sleeve Fit",
      img: "images/Lehanga5.jpeg"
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
        p.desc.toLowerCase().indexOf(query) !== -1 ||
        p.category.toLowerCase().indexOf(query) !== -1;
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
                '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" onerror="this.style.opacity=0.25" />' +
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
      
