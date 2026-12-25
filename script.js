/* =========================================================
   VELORA — PREMIUM LUXURY E-COMMERCE
   Main storefront, catalogue, search, cart and checkout logic

   CATALOGUE:
   40 products across Clothing, Handbags, Shoes and Lifestyle.

   IMPORTANT:
   Lifestyle is a temporary category containing Watches and
   Accessories. These are separated internally using the
   subCategory property, so they can become independent
   categories later without changing the cart engine.

   PRODUCT IMAGES:
   All catalogue images are stored locally in assets/images/.

   CURRENCY:
   Both NGN and USD are displayed.
   Exchange rate is a configured reference, not a live rate.

   CHECKOUT:
   Demonstration only. No real payment is processed.
   ========================================================= */

"use strict";

/* ---------- 1. CONFIGURATION ---------- */

const VELORA_CONFIG = {
    exchangeRate: 1500,
    cartKey: "velora_cart_v1",
    themeKey: "velora_theme_v1",
    currencyKey: "velora_currency_v1",
    defaultTheme: "ivory",
    defaultCurrency: "NGN"
};

const VALID_THEMES = ["ivory", "midnight", "emerald", "rose", "ocean"];


/* ---------- 2. PRODUCT CATALOGUE ---------- */
/*
   To add a product:
   1. Add a new object to the correct category array.
   2. Give it a unique ID.
   3. Add its image to the matching assets/images folder.
   4. Use the exact image path in the image property.

   Lifestyle products have a subCategory property.
   This makes future category separation easier.
*/

const PRODUCTS = [

    /* ===== CLOTHING — 10 PRODUCTS ===== */

    {
        id: "cl001",
        name: "The Sculpted Evening Dress",
        category: "Clothing",
        subCategory: "Dresses",
        price: 185000,
        image: "assets/images/clothing/cl1.jpg",
        description: "An elegant evening dress designed with a refined silhouette and a timeless finish.",
        tag: "Bestseller",
        colors: ["Black", "Ivory"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: "cl002",
        name: "Silk Satin Occasion Gown",
        category: "Clothing",
        subCategory: "Dresses",
        price: 245000,
        image: "assets/images/clothing/cl2.jpg",
        description: "A graceful satin gown created for special occasions and sophisticated evenings.",
        tag: "Elegant",
        colors: ["Champagne", "Black"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: "cl003",
        name: "Tailored Luxe Blazer",
        category: "Clothing",
        subCategory: "Outerwear",
        price: 165000,
        image: "assets/images/clothing/cl3.jpg",
        description: "A sharply tailored blazer that brings structure and polish to modern dressing.",
        tag: "Signature",
        colors: ["Black", "Cream"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: "cl004",
        name: "Cashmere Blend Knit",
        category: "Clothing",
        subCategory: "Knitwear",
        price: 125000,
        image: "assets/images/clothing/cl4.jpg",
        description: "A soft knitwear essential with a luxurious feel and understated styling.",
        tag: "Premium",
        colors: ["Beige", "Grey"],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "cl005",
        name: "Modern Wide-Leg Trousers",
        category: "Clothing",
        subCategory: "Trousers",
        price: 98000,
        image: "assets/images/clothing/cl5.jpg",
        description: "Contemporary wide-leg trousers designed for effortless, versatile styling.",
        tag: "",
        colors: ["Black", "Stone"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: "cl006",
        name: "Signature Linen Set",
        category: "Clothing",
        subCategory: "Sets",
        price: 155000,
        image: "assets/images/clothing/cl6.jpg",
        description: "A coordinated linen set offering relaxed sophistication for warm-weather dressing.",
        tag: "New",
        colors: ["Natural", "White"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: "cl007",
        name: "The Heritage Trench Coat",
        category: "Clothing",
        subCategory: "Outerwear",
        price: 285000,
        image: "assets/images/clothing/cl7.jpg",
        description: "A timeless trench coat with a refined finish and enduring appeal.",
        tag: "Luxury",
        colors: ["Camel", "Black"],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "cl008",
        name: "Minimalist Column Skirt",
        category: "Clothing",
        subCategory: "Skirts",
        price: 92000,
        image: "assets/images/clothing/cl8.jpg",
        description: "A clean, elegant column skirt made for understated everyday luxury.",
        tag: "",
        colors: ["Black", "Ivory"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: "cl009",
        name: "Velora Statement Blouse",
        category: "Clothing",
        subCategory: "Tops",
        price: 89000,
        image: "assets/images/clothing/cl9.jpg",
        description: "A statement blouse that adds a distinctive touch to both formal and casual looks.",
        tag: "Featured",
        colors: ["White", "Blush"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: "cl010",
        name: "Luxury Knit Polo",
        category: "Clothing",
        subCategory: "Knitwear",
        price: 105000,
        image: "assets/images/clothing/cl10.jpg",
        description: "A refined knit polo designed to bring a polished finish to relaxed dressing.",
        tag: "",
        colors: ["Navy", "Cream"],
        sizes: ["S", "M", "L", "XL"]
    },


    /* ===== HANDBAGS — 10 PRODUCTS ===== */

    {
        id: "hb001",
        name: "Aurelia Structured Tote",
        category: "Handbags",
        subCategory: "Tote Bags",
        price: 225000,
        image: "assets/images/handbags/hb1.jpg",
        description: "A structured tote with a sophisticated shape and practical everyday appeal.",
        tag: "Bestseller",
        colors: ["Black", "Tan"],
        sizes: ["One Size"]
    },
    {
        id: "hb002",
        name: "Mini Evening Clutch",
        category: "Handbags",
        subCategory: "Clutches",
        price: 145000,
        image: "assets/images/handbags/hb2.jpg",
        description: "A compact evening clutch designed to complement refined occasionwear.",
        tag: "Evening Edit",
        colors: ["Black", "Gold"],
        sizes: ["One Size"]
    },
    {
        id: "hb003",
        name: "The Crescent Shoulder Bag",
        category: "Handbags",
        subCategory: "Shoulder Bags",
        price: 195000,
        image: "assets/images/handbags/hb3.jpg",
        description: "A modern crescent-shaped shoulder bag with a distinctive, elegant profile.",
        tag: "New",
        colors: ["Chocolate", "Black"],
        sizes: ["One Size"]
    },
    {
        id: "hb004",
        name: "Luxe Everyday Satchel",
        category: "Handbags",
        subCategory: "Satchels",
        price: 210000,
        image: "assets/images/handbags/hb4.jpg",
        description: "A versatile satchel designed to transition effortlessly from work to weekend.",
        tag: "",
        colors: ["Tan", "Black"],
        sizes: ["One Size"]
    },
    {
        id: "hb005",
        name: "Pearl Detail Top Handle",
        category: "Handbags",
        subCategory: "Top Handle Bags",
        price: 260000,
        image: "assets/images/handbags/hb5.jpg",
        description: "A distinctive top-handle bag finished with delicate pearl-inspired detailing.",
        tag: "Signature",
        colors: ["Ivory", "Black"],
        sizes: ["One Size"]
    },
    {
        id: "hb006",
        name: "Weekend Travel Holdall",
        category: "Handbags",
        subCategory: "Travel Bags",
        price: 315000,
        image: "assets/images/handbags/hb6.jpg",
        description: "A spacious travel companion created for stylish weekend getaways.",
        tag: "Travel Edit",
        colors: ["Brown", "Black"],
        sizes: ["One Size"]
    },
    {
        id: "hb007",
        name: "Soft Leather Hobo",
        category: "Handbags",
        subCategory: "Hobo Bags",
        price: 185000,
        image: "assets/images/handbags/hb7.jpg",
        description: "A relaxed hobo silhouette with a soft, elegant appearance.",
        tag: "",
        colors: ["Chocolate", "Cream"],
        sizes: ["One Size"]
    },
    {
        id: "hb008",
        name: "Velora Box Bag",
        category: "Handbags",
        subCategory: "Structured Bags",
        price: 235000,
        image: "assets/images/handbags/hb8.jpg",
        description: "A structured box bag with clean lines and a recognisable VELORA finish.",
        tag: "Signature",
        colors: ["Black", "Burgundy"],
        sizes: ["One Size"]
    },
    {
        id: "hb009",
        name: "Chain Accent Crossbody",
        category: "Handbags",
        subCategory: "Crossbody Bags",
        price: 175000,
        image: "assets/images/handbags/hb9.jpg",
        description: "A versatile crossbody bag featuring a refined chain accent.",
        tag: "",
        colors: ["Black", "Gold"],
        sizes: ["One Size"]
    },
    {
        id: "hb010",
        name: "The Grand Shopper",
        category: "Handbags",
        subCategory: "Shopper Bags",
        price: 245000,
        image: "assets/images/handbags/hb10.jpg",
        description: "A generously sized shopper that combines practicality with luxury styling.",
        tag: "Everyday Essential",
        colors: ["Tan", "Black"],
        sizes: ["One Size"]
    },


    /* ===== SHOES — 13 PRODUCTS ===== */

    {
        id: "sh001",
        name: "Sculpted Leather Pumps",
        category: "Shoes",
        subCategory: "Pumps",
        price: 165000,
        image: "assets/images/shoes/sh1.jpg",
        description: "Sculpted leather pumps designed to bring timeless elegance to formal looks.",
        tag: "Bestseller",
        colors: ["Black", "Nude"],
        sizes: ["36", "37", "38", "39", "40", "41"]
    },
    {
        id: "sh002",
        name: "City Luxe Sneakers",
        category: "Shoes",
        subCategory: "Sneakers",
        price: 145000,
        image: "assets/images/shoes/sh2.jpg",
        description: "Contemporary sneakers created for comfort and elevated everyday styling.",
        tag: "Everyday Luxe",
        colors: ["White", "Black"],
        sizes: ["36", "37", "38", "39", "40", "41", "42"]
    },
    {
        id: "sh003",
        name: "Evening Strappy Heels",
        category: "Shoes",
        subCategory: "Heels",
        price: 155000,
        image: "assets/images/shoes/sh3.jpg",
        description: "Elegant strappy heels made for special occasions and evening dressing.",
        tag: "Evening Edit",
        colors: ["Black", "Gold"],
        sizes: ["36", "37", "38", "39", "40", "41"]
    },
    {
        id: "sh004",
        name: "Classic Leather Ballet Flats",
        category: "Shoes",
        subCategory: "Flats",
        price: 115000,
        image: "assets/images/shoes/sh4.jpg",
        description: "Classic leather ballet flats offering a graceful and versatile finish.",
        tag: "",
        colors: ["Black", "Tan"],
        sizes: ["36", "37", "38", "39", "40", "41"]
    },
    {
        id: "sh005",
        name: "Satin Occasion Sandals",
        category: "Shoes",
        subCategory: "Sandals",
        price: 135000,
        image: "assets/images/shoes/sh5.jpg",
        description: "Satin occasion sandals designed to complement elegant eventwear.",
        tag: "Occasion Wear",
        colors: ["Champagne", "Black"],
        sizes: ["36", "37", "38", "39", "40", "41"]
    },
    {
        id: "sh006",
        name: "Modern Ankle Boots",
        category: "Shoes",
        subCategory: "Boots",
        price: 195000,
        image: "assets/images/shoes/sh6.jpg",
        description: "Modern ankle boots with a versatile silhouette and polished finish.",
        tag: "",
        colors: ["Black", "Brown"],
        sizes: ["36", "37", "38", "39", "40", "41"]
    },
    {
        id: "sh007",
        name: "Minimalist Ballet Flats",
        category: "Shoes",
        subCategory: "Flats",
        price: 105000,
        image: "assets/images/shoes/sh7.jpg",
        description: "Minimal ballet flats designed for simple, effortless everyday styling.",
        tag: "",
        colors: ["Cream", "Black"],
        sizes: ["36", "37", "38", "39", "40", "41"]
    },
    {
        id: "sh008",
        name: "Velora Court Sneakers",
        category: "Shoes",
        subCategory: "Sneakers",
        price: 155000,
        image: "assets/images/shoes/sh8.jpg",
        description: "Court-inspired sneakers with a clean profile and contemporary appeal.",
        tag: "Signature",
        colors: ["White", "Navy"],
        sizes: ["36", "37", "38", "39", "40", "41", "42"]
    },
    {
        id: "sh009",
        name: "Crystal Accent Heels",
        category: "Shoes",
        subCategory: "Heels",
        price: 185000,
        image: "assets/images/shoes/sh9.jpg",
        description: "Statement heels finished with crystal-inspired accents for special occasions.",
        tag: "Statement",
        colors: ["Silver", "Black"],
        sizes: ["36", "37", "38", "39", "40", "41"]
    },
    {
        id: "sh010",
        name: "Weekend Luxe Slides",
        category: "Shoes",
        subCategory: "Slides",
        price: 85000,
        image: "assets/images/shoes/sh10.jpg",
        description: "Relaxed slides designed for comfortable and refined off-duty styling.",
        tag: "",
        colors: ["Tan", "Black"],
        sizes: ["36", "37", "38", "39", "40", "41"]
    },
    {
        id: "sh011",
        name: "Premium Retro Sneakers",
        category: "Shoes",
        subCategory: "Sneakers",
        price: 175000,
        image: "assets/images/shoes/sh11.jpg",
        description: "Retro-inspired sneakers with a premium finish and versatile styling.",
        tag: "New",
        colors: ["Cream", "Brown"],
        sizes: ["36", "37", "38", "39", "40", "41", "42"]
    },
    {
        id: "sh012",
        name: "Velora Street Sneakers",
        category: "Shoes",
        subCategory: "Sneakers",
        price: 165000,
        image: "assets/images/shoes/sh12.jpg",
        description: "Street-inspired sneakers designed for confident everyday wear.",
        tag: "Street Edit",
        colors: ["White", "Black"],
        sizes: ["36", "37", "38", "39", "40", "41", "42"]
    },
    {
        id: "sh013",
        name: "Signature Running Sneakers",
        category: "Shoes",
        subCategory: "Sneakers",
        price: 185000,
        image: "assets/images/shoes/sh13.jpg",
        description: "A sporty signature sneaker combining a dynamic look with everyday versatility.",
        tag: "Signature",
        colors: ["Grey", "White"],
        sizes: ["36", "37", "38", "39", "40", "41", "42"]
    },


    /* ===== LIFESTYLE — 7 PRODUCTS ===== */
    /*
       TEMPORARY LIFESTYLE MODULE — START

       This group currently contains:
       - 3 Watches
       - 4 Accessories

       When the categories are separated in a future update,
       change the category values and update the category
       navigation. The cart and product engine can remain.
    */

    {
        id: "wa001",
        name: "Classic Heritage Watch",
        category: "Lifestyle",
        subCategory: "Watches",
        price: 285000,
        image: "assets/images/lifestyle/wa1.jpg",
        description: "A classic timepiece inspired by timeless design and refined craftsmanship.",
        tag: "Heritage",
        colors: ["Gold", "Silver"],
        sizes: ["One Size"]
    },
    {
        id: "wa002",
        name: "Midnight Chronograph",
        category: "Lifestyle",
        subCategory: "Watches",
        price: 365000,
        image: "assets/images/lifestyle/wa2.jpg",
        description: "A distinctive chronograph-style watch with a bold and polished appearance.",
        tag: "Premium",
        colors: ["Black", "Silver"],
        sizes: ["One Size"]
    },
    {
        id: "wa003",
        name: "Rose Gold Minimal Watch",
        category: "Lifestyle",
        subCategory: "Watches",
        price: 315000,
        image: "assets/images/lifestyle/wa3.jpg",
        description: "A minimalist timepiece with a refined rose-gold finish.",
        tag: "Elegant",
        colors: ["Rose Gold"],
        sizes: ["One Size"]
    },
    {
        id: "ac001",
        name: "Sculpted Gold Earrings",
        category: "Lifestyle",
        subCategory: "Accessories",
        price: 68000,
        image: "assets/images/lifestyle/ac1.jpg",
        description: "Sculptural earrings designed to add a distinctive finishing touch.",
        tag: "Accessories",
        colors: ["Gold"],
        sizes: ["One Size"]
    },
    {
        id: "ac002",
        name: "Pearl Accent Necklace",
        category: "Lifestyle",
        subCategory: "Accessories",
        price: 78000,
        image: "assets/images/lifestyle/ac2.jpg",
        description: "A refined necklace featuring elegant pearl-inspired detailing.",
        tag: "",
        colors: ["Gold", "Silver"],
        sizes: ["One Size"]
    },
    {
        id: "ac003",
        name: "Statement Sunglasses",
        category: "Lifestyle",
        subCategory: "Accessories",
        price: 95000,
        image: "assets/images/lifestyle/ac3.jpg",
        description: "Statement sunglasses designed to complete a confident, modern look.",
        tag: "Statement",
        colors: ["Black", "Brown"],
        sizes: ["One Size"]
    },
    {
        id: "ac004",
        name: "Velora Fashion Glasses",
        category: "Lifestyle",
        subCategory: "Accessories",
        price: 85000,
        image: "assets/images/lifestyle/ac4.jpg",
        description: "Fashion glasses with a clean silhouette and contemporary character.",
        tag: "",
        colors: ["Black", "Tortoise"],
        sizes: ["One Size"]
    }

    /* TEMPORARY LIFESTYLE MODULE — END */
];


/* ---------- 3. SHARED STATE ---------- */

let cart = loadCart();
let activeCurrency = loadCurrency();
let activeTheme = loadTheme();


/* ---------- 4. GENERAL HELPERS ---------- */

function getProductById(id) {
    return PRODUCTS.find(product => product.id === String(id));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

function formatPrice(amount, currency = "NGN") {
    const value = currency === "USD"
        ? amount / VELORA_CONFIG.exchangeRate
        : amount;

    return new Intl.NumberFormat(
        currency === "USD" ? "en-US" : "en-NG",
        {
            style: "currency",
            currency,
            maximumFractionDigits: currency === "USD" ? 2 : 0
        }
    ).format(value);
}

/*
   Both currencies are displayed so local and international
   visitors can understand the product price.

   The configured exchange rate is a reference rate only.
*/

function displayPrice(amount) {
    const naira = formatPrice(amount, "NGN");
    const dollars = formatPrice(amount, "USD");

    if (activeCurrency === "USD") {
        return `
            <span class="price-primary">${dollars}</span>
            <span class="price-secondary">${naira}</span>
        `;
    }

    return `
        <span class="price-primary">${naira}</span>
        <span class="price-secondary">${dollars}</span>
    `;
}

function getPageName() {
    return window.location.pathname.split("/").pop().toLowerCase();
}

function showMessage(element, message, type = "info") {
    if (!element) return;

    element.textContent = message;
    element.className = `form-message ${type}`;
}


/* ---------- 5. THEME MANAGEMENT ---------- */

function loadTheme() {
    try {
        const savedTheme = localStorage.getItem(VELORA_CONFIG.themeKey);
        return VALID_THEMES.includes(savedTheme)
            ? savedTheme
            : VELORA_CONFIG.defaultTheme;
    } catch (error) {
        return VELORA_CONFIG.defaultTheme;
    }
}

function setTheme(theme) {
    if (!VALID_THEMES.includes(theme)) return;

    activeTheme = theme;

    document.documentElement.dataset.theme = theme;

    try {
        localStorage.setItem(VELORA_CONFIG.themeKey, theme);
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

    document.querySelectorAll("[data-theme-choice]").forEach(button => {
        const selected = button.dataset.themeChoice === theme;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
}

function setupThemes() {
    setTheme(activeTheme);

    document.querySelectorAll("[data-theme-choice]").forEach(button => {
        button.addEventListener("click", () => {
            setTheme(button.dataset.themeChoice);
        });
    });
}


/* ---------- 6. CURRENCY PREFERENCE ---------- */

function loadCurrency() {
    try {
        const savedCurrency = localStorage.getItem(VELORA_CONFIG.currencyKey);

        return savedCurrency === "USD" || savedCurrency === "NGN"
            ? savedCurrency
            : VELORA_CONFIG.defaultCurrency;
    } catch (error) {
        return VELORA_CONFIG.defaultCurrency;
    }
}

function setCurrency(currency) {
    if (currency !== "NGN" && currency !== "USD") return;

    activeCurrency = currency;

    try {
        localStorage.setItem(VELORA_CONFIG.currencyKey, currency);
    } catch (error) {
        console.warn("Currency preference could not be saved.");
    }

    document.querySelectorAll("[data-currency-choice]").forEach(button => {
        const selected = button.dataset.currencyChoice === currency;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    renderProducts();
    renderFeaturedProducts();
    renderProductDetails();
    renderCart();
    renderCheckoutSummary();
}

function setupCurrency() {
    document.querySelectorAll("[data-currency-choice]").forEach(button => {
        button.addEventListener("click", () => {
            setCurrency(button.dataset.currencyChoice);
        });
    });

    setCurrency(activeCurrency);
}


/* ---------- 7. PRODUCT CARD ---------- */

function createProductCard(product) {
    const productName = escapeHTML(product.name);
    const productImage = escapeHTML(product.image);
    const productId = escapeHTML(product.id);
    const productTag = product.tag
        ? `<span class="product-tag">${escapeHTML(product.tag)}</span>`
        : "";

    return `
        <article class="product-card">
            <a
                class="product-image"
                href="product.html?id=${encodeURIComponent(product.id)}"
                aria-label="View ${productName}"
            >
                <img
                    src="${productImage}"
                    alt="${productName}"
                    loading="lazy"
                    decoding="async"
                >
                ${productTag}
            </a>

            <div class="product-info">
                <p class="product-category">
                    ${escapeHTML(product.category)}
                </p>

                <h3>
                    <a href="product.html?id=${encodeURIComponent(product.id)}">
                        ${productName}
                    </a>
                </h3>

                <div class="product-price">
                    ${displayPrice(product.price)}
                </div>

                <div class="product-actions">
                    <button
                        class="btn btn-outline add-to-cart"
                        type="button"
                        data-add-cart="${productId}"
                    >
                        Add to Bag
                    </button>
                </div>
            </div>
        </article>
    `;
}


/* ---------- 8. FEATURED PRODUCTS ---------- */

function renderFeaturedProducts() {
    const container = document.getElementById("featuredProducts");
    if (!container) return;

    const featured = PRODUCTS.filter(product =>
        ["Bestseller", "Signature", "New", "Featured"].includes(product.tag)
    ).slice(0, 8);

    container.innerHTML = featured.map(createProductCard).join("");
}


/* ---------- 9. SHOP PAGE AND FILTERING ---------- */

function syncCategoryFilter() {
    const filter = document.getElementById("categoryFilter");
    if (!filter) return;

    const currentValue = filter.value;

    const categories = ["All", "Clothing", "Handbags", "Shoes", "Lifestyle"];

    filter.innerHTML = categories.map(category => {
        const value = category === "All" ? "" : category;

        return `
            <option value="${escapeHTML(value)}">
                ${escapeHTML(category)}
            </option>
        `;
    }).join("");

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");

    if (requestedCategory && categories.includes(requestedCategory)) {
        filter.value = requestedCategory;
    } else if (categories.some(category =>
        category !== "All" && category === currentValue
    )) {
        filter.value = currentValue;
    }
}

function getFilteredProducts() {
    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortSelect = document.getElementById("sortProducts");

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "";

    const sortValue = sortSelect
        ? sortSelect.value
        : "";

    let filtered = PRODUCTS.filter(product => {
        const matchesCategory =
            !selectedCategory || product.category === selectedCategory;

        const searchableText = [
            product.name,
            product.category,
            product.subCategory,
            product.description
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    if (sortValue === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
}

function renderProducts() {
    const container = document.getElementById("productGrid");
    if (!container) return;

    const filtered = getFilteredProducts();

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No products found</h3>
                <p>Try another search term or category.</p>
            </div>
        `;
    } else {
        container.innerHTML = filtered.map(createProductCard).join("");
    }

    const count = document.getElementById("productCount");

    if (count) {
        count.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    }
}

function setupProductFilters() {
    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortSelect = document.getElementById("sortProducts");

    syncCategoryFilter();

    if (searchInput) {
        searchInput.addEventListener("input", renderProducts);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", renderProducts);
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", renderProducts);
    }

    renderProducts();
}


/* ---------- 10. CART STORAGE ---------- */

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem(VELORA_CONFIG.cartKey) || "[]"
        );

        if (!Array.isArray(savedCart)) return [];

        /*
           Remove old or invalid product IDs from previously
           saved carts. This prevents discontinued catalogue
           entries from appearing as broken cart items.
        */

        return savedCart
            .filter(item =>
                item &&
                getProductById(item.id) &&
                Number.isInteger(Number(item.quantity)) &&
                Number(item.quantity) > 0
            )
            .map(item => ({
                id: String(item.id),
                quantity: Math.min(Number(item.quantity), 99),
                size: String(item.size || ""),
                color: String(item.color || "")
            }));
    } catch (error) {
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(
            VELORA_CONFIG.cartKey,
            JSON.stringify(cart)
        );
    } catch (error) {
        console.warn("Shopping bag could not be saved on this device.");
    }
}

function addToCart(productId, quantity = 1, size = "", color = "") {
    const product = getProductById(productId);

    if (!product) return;

    const safeQuantity = Math.max(
        1,
        Math.min(99, parseInt(quantity, 10) || 1)
    );

    const existingItem = cart.find(item =>
        item.id === product.id &&
        item.size === size &&
        item.color === color
    );

    if (existingItem) {
        existingItem.quantity = Math.min(
            99,
            existingItem.quantity + safeQuantity
        );
    } else {
        cart.push({
            id: product.id,
            quantity: safeQuantity,
            size,
            color
        });
    }

    saveCart();
    updateCartCount();

    const message = document.getElementById("cartMessage");

    if (message) {
        showMessage(message, `${product.name} added to your bag.`, "success");
    }
}

function removeFromCart(productId, size = "", color = "") {
    cart = cart.filter(item => !(
        item.id === productId &&
        item.size === size &&
        item.color === color
    ));

    saveCart();
    renderCart();
    updateCartCount();
}

function updateCartQuantity(productId, quantity, size = "", color = "") {
    const item = cart.find(cartItem =>
        cartItem.id === productId &&
        cartItem.size === size &&
        cartItem.color === color
    );

    if (!item) return;

    const newQuantity = parseInt(quantity, 10);

    if (!Number.isFinite(newQuantity) || newQuantity <= 0) {
        removeFromCart(productId, size, color);
        return;
    }

    item.quantity = Math.min(99, newQuantity);

    saveCart();
    renderCart();
    updateCartCount();
}

function getCartItems() {
    return cart.map(item => {
        const product = getProductById(item.id);

        if (!product) return null;

        return {
            ...item,
            product,
            lineTotal: product.price * item.quantity
        };
    }).filter(Boolean);
}

function getCartTotal() {
    return getCartItems().reduce(
        (total, item) => total + item.lineTotal,
        0
    );
}

function updateCartCount() {
    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.querySelectorAll("#cartCount, [data-cart-count]").forEach(element => {
        element.textContent = count;
    });
}


/* ---------- 11. CART PAGE ---------- */

function renderCart() {
    const container = document.getElementById("cartItems");
    const subtotalElement = document.getElementById("cartSubtotal");
    const totalElement = document.getElementById("cartTotal");

    if (!container) return;

    const items = getCartItems();

    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>Your bag is currently empty</h2>
                <p>Discover pieces selected for timeless style.</p>
                <a href="shop.html" class="btn btn-primary">Explore Collection</a>
            </div>
        `;
    } else {
        container.innerHTML = items.map(item => {
            const product = item.product;

            return `
                <article class="cart-item">
                    <a href="product.html?id=${encodeURIComponent(product.id)}">
                        <img
                            src="${escapeHTML(product.image)}"
                            alt="${escapeHTML(product.name)}"
                            loading="lazy"
                        >
                    </a>

                    <div class="cart-item-info">
                        <h3>${escapeHTML(product.name)}</h3>

                        <p>${displayPrice(product.price)}</p>

                        ${item.size ? `<p>Size: ${escapeHTML(item.size)}</p>` : ""}
                        ${item.color ? `<p>Colour: ${escapeHTML(item.color)}</p>` : ""}

                        <label>
                            Quantity
                            <input
                                type="number"
                                min="1"
                                max="99"
                                value="${item.quantity}"
                                data-cart-quantity="${escapeHTML(product.id)}"
                                data-cart-size="${escapeHTML(item.size)}"
                                data-cart-color="${escapeHTML(item.color)}"
                            >
                        </label>

                        <button
                            type="button"
                            class="remove-item"
                            data-remove-cart="${escapeHTML(product.id)}"
                            data-remove-size="${escapeHTML(item.size)}"
                            data-remove-color="${escapeHTML(item.color)}"
                        >
                            Remove
                        </button>
                    </div>

                    <div class="cart-item-total">
                        ${displayPrice(item.lineTotal)}
                    </div>
                </article>
            `;
        }).join("");
    }

    const subtotal = getCartTotal();

    if (subtotalElement) {
        subtotalElement.innerHTML = displayPrice(subtotal);
    }

    if (totalElement) {
        totalElement.innerHTML = displayPrice(subtotal);
    }

    updateCartCount();
}


/* ---------- 12. PRODUCT DETAILS PAGE ---------- */

function renderProductDetails() {
    const container = document.getElementById("productDetails");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id") || params.get("product");
    const product = getProductById(productId);

    if (!product) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>Product not found</h2>
                <p>This product may no longer be available.</p>
                <a href="shop.html" class="btn btn-primary">Return to Shop</a>
            </div>
        `;
        return;
    }

    const sizeOptions = product.sizes.map(size => `
        <option value="${escapeHTML(size)}">${escapeHTML(size)}</option>
    `).join("");

    const colorOptions = product.colors.map(color => `
        <option value="${escapeHTML(color)}">${escapeHTML(color)}</option>
    `).join("");

    container.innerHTML = `
        <div class="product-detail-layout">
            <div class="product-gallery">
                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                >
            </div>

            <div class="product-detail-info">
                <p class="product-category">
                    ${escapeHTML(product.category)}
                    ${product.subCategory ? ` / ${escapeHTML(product.subCategory)}` : ""}
                </p>

                <h1>${escapeHTML(product.name)}</h1>

                <div class="product-price">
                    ${displayPrice(product.price)}
                </div>

                <p>${escapeHTML(product.description)}</p>

                <div class="product-option">
                    <label for="detailSize">Size</label>
                    <select id="detailSize">
                        ${sizeOptions}
                    </select>
                </div>

                <div class="product-option">
                    <label for="detailColour">Colour</label>
                    <select id="detailColour">
                        ${colorOptions}
                    </select>
                </div>

                <div class="product-option">
                    <label for="detailQuantity">Quantity</label>
                    <input
                        id="detailQuantity"
                        type="number"
                        min="1"
                        max="99"
                        value="1"
                    >
                </div>

                <button
                    id="detailAddToCart"
                    class="btn btn-primary"
                    type="button"
                    data-detail-product="${escapeHTML(product.id)}"
                >
                    Add to Bag
                </button>

                <p id="cartMessage" class="form-message" aria-live="polite"></p>
            </div>
        </div>
    `;
}


/* ---------- 13. CHECKOUT SUMMARY ---------- */

function renderCheckoutSummary() {
    const container = document.getElementById("checkoutSummary");
    if (!container) return;

    const items = getCartItems();

    if (items.length === 0) {
        container.innerHTML = `
            <p>Your bag is empty.</p>
            <a href="shop.html">Continue shopping</a>
        `;
        return;
    }

    const rows = items.map(item => `
        <div class="checkout-summary-item">
            <span>
                ${escapeHTML(item.product.name)}
                × ${item.quantity}
            </span>
            <strong>${displayPrice(item.lineTotal)}</strong>
        </div>
    `).join("");

    container.innerHTML = `
        ${rows}
        <div class="checkout-summary-total">
            <strong>Order Total</strong>
            <strong>${displayPrice(getCartTotal())}</strong>
        </div>
        <p class="checkout-notice">
            Demonstration checkout only. No payment will be collected.
        </p>
    `;
}

function setupCheckout() {
    const form = document.getElementById("checkoutForm");
    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        if (getCartItems().length === 0) {
            alert("Your shopping bag is empty. Please add a product first.");
            return;
        }

        const message = document.getElementById("checkoutMessage");

        showMessage(
            message,
            "This is a demonstration checkout. No order or payment has been submitted.",
            "info"
        );
    });
}


/* ---------- 14. NEWSLETTER AND CONTACT FORMS ---------- */
/*
   These forms are not connected to an email delivery service
   in this static GitHub Pages version.

   Do not display a false success message suggesting that an
   email has been sent. A real form service must be connected
   before email delivery can be claimed.
*/

function setupNewsletter() {
    const form = document.getElementById("newsletterForm");
    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const emailInput = document.getElementById("newsletterEmail");
        const message = document.getElementById("newsletterMessage");

        if (!emailInput || !emailInput.checkValidity()) {
            emailInput?.reportValidity();
            return;
        }

        showMessage(
            message,
            "Thank you for your interest. Newsletter registration is not connected yet.",
            "info"
        );
    });
}

function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const message = document.getElementById("contactMessage");

        showMessage(
            message,
            "Your form is ready, but email delivery has not been connected yet. Please contact velora@gmail.com directly.",
            "info"
        );
    });
}


/* ---------- 15. MOBILE NAVIGATION ---------- */

function setupMobileNavigation() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");

        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Open navigation menu");
        });
    });
}


/* ---------- 16. GLOBAL PRODUCT AND CART CLICKS ---------- */

function setupGlobalClickHandlers() {
    document.addEventListener("click", event => {
        const addButton = event.target.closest("[data-add-cart]");

        if (addButton) {
            const productId = addButton.dataset.addCart;
            addToCart(productId);
            return;
        }

        const detailButton = event.target.closest("[data-detail-product]");

        if (detailButton) {
            const productId = detailButton.dataset.detailProduct;

            const size = document.getElementById("detailSize")?.value || "";
            const color = document.getElementById("detailColour")?.value || "";
            const quantity = document.getElementById("detailQuantity")?.value || 1;

            addToCart(productId, quantity, size, color);
            return;
        }

        const removeButton = event.target.closest("[data-remove-cart]");

        if (removeButton) {
            removeFromCart(
                removeButton.dataset.removeCart,
                removeButton.dataset.removeSize || "",
                removeButton.dataset.removeColor || ""
            );
        }
    });

    document.addEventListener("change", event => {
        const quantityInput = event.target.closest("[data-cart-quantity]");

        if (!quantityInput) return;

        updateCartQuantity(
            quantityInput.dataset.cartQuantity,
            quantityInput.value,
            quantityInput.dataset.cartSize || "",
            quantityInput.dataset.cartColor || ""
        );
    });
}


/* ---------- 17. IMAGE ERROR HANDLING ---------- */

function setupImageFallbacks() {
    document.addEventListener("error", event => {
        const image = event.target;

        if (image.tagName !== "IMG") return;

        image.classList.add("image-unavailable");
        image.alt = image.alt
            ? `${image.alt} — image unavailable`
            : "Product image unavailable";
    }, true);
}


/* ---------- 18. INITIALISE WEBSITE ---------- */

function initialiseVelora() {
    setupThemes();
    setupCurrency();
    setupMobileNavigation();

    renderFeaturedProducts();

    setupProductFilters();
    renderProductDetails();
    renderCart();
    renderCheckoutSummary();

    setupCheckout();
    setupNewsletter();
    setupContactForm();

    setupGlobalClickHandlers();
    setupImageFallbacks();

    updateCartCount();
}

document.addEventListener("DOMContentLoaded", initialiseVelora);