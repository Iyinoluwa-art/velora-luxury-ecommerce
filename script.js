
/* =========================================================
   VELORA — PREMIUM LUXURY E-COMMERCE
   Complete website functionality
   Catalogue: 63 products | 6 categories
   Themes: Ivory, Midnight, Emerald, Rose, Ocean

   IMPORTANT:
   - Cart and preferences are saved in localStorage.
   - Checkout is a demonstration only.
   - No real payment or email submission is performed.
   ========================================================= */


/* =========================================================
   1. WEBSITE CONFIGURATION
   ========================================================= */

const VELORA_CONFIG = {
    exchangeRate: 1500,
    cartKey: "velora_cart_v1",
    themeKey: "velora_theme_v1",
    currencyKey: "velora_currency_v1",
    defaultTheme: "ivory",
    defaultCurrency: "NGN"
};


/* =========================================================
   2. PRODUCT CATALOGUE
   63 PRODUCTS — 6 CATEGORIES

   Image folders:
   assets/images/clothing/
   assets/images/handbags/
   assets/images/shoes/
   assets/images/watches/
   assets/images/accessories/
   assets/images/beauty/
   ========================================================= */

const PRODUCTS = [

    /* ---------- CLOTHING — 10 PRODUCTS ---------- */

    {
        id: "cl001",
        name: "The Sculpted Evening Dress",
        category: "Clothing",
        price: 185000,
        image: "assets/images/clothing/cl1.jpg",
        tag: "Bestseller",
        description: "An elegant evening dress designed for refined occasions.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["Black", "Ivory", "Champagne"]
    },
    {
        id: "cl002",
        name: "Silk Satin Occasion Gown",
        category: "Clothing",
        price: 225000,
        image: "assets/images/clothing/cl2.jpg",
        tag: "Elegant",
        description: "A graceful satin gown for special occasions.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["Champagne", "Black", "Rose"]
    },
    {
        id: "cl003",
        name: "Tailored Luxe Blazer",
        category: "Clothing",
        price: 145000,
        image: "assets/images/clothing/cl3.jpg",
        tag: "Signature",
        description: "A refined tailored blazer with a timeless silhouette.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["Black", "Cream", "Navy"]
    },
    {
        id: "cl004",
        name: "Cashmere Blend Knit",
        category: "Clothing",
        price: 98000,
        image: "assets/images/clothing/cl4.jpg",
        tag: "Premium",
        description: "A soft knitwear essential for elevated everyday dressing.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["Cream", "Brown", "Grey"]
    },
    {
        id: "cl005",
        name: "Modern Wide-Leg Trousers",
        category: "Clothing",
        price: 89000,
        image: "assets/images/clothing/cl5.jpg",
        tag: "Modern",
        description: "Modern wide-leg trousers with a polished finish.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["Black", "Beige", "Brown"]
    },
    {
        id: "cl006",
        name: "Signature Linen Set",
        category: "Clothing",
        price: 135000,
        image: "assets/images/clothing/cl6.jpg",
        tag: "New",
        description: "A coordinated linen set for effortless sophistication.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["White", "Sand", "Olive"]
    },
    {
        id: "cl007",
        name: "The Heritage Trench Coat",
        category: "Clothing",
        price: 210000,
        image: "assets/images/clothing/cl7.jpg",
        tag: "Classic",
        description: "A timeless outerwear piece with a refined finish.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["Camel", "Black", "Stone"]
    },
    {
        id: "cl008",
        name: "Minimalist Column Skirt",
        category: "Clothing",
        price: 78000,
        image: "assets/images/clothing/cl8.jpg",
        tag: "Minimal",
        description: "A clean, versatile skirt for contemporary styling.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["Black", "Ivory", "Brown"]
    },
    {
        id: "cl009",
        name: "Velora Statement Blouse",
        category: "Clothing",
        price: 85000,
        image: "assets/images/clothing/cl9.jpg",
        tag: "Featured",
        description: "A statement blouse designed to elevate everyday looks.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["White", "Black", "Rose"]
    },
    {
        id: "cl010",
        name: "Luxury Knit Polo",
        category: "Clothing",
        price: 92000,
        image: "assets/images/clothing/cl10.jpg",
        tag: "Essential",
        description: "A premium knit polo with understated detailing.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colours: ["Navy", "Cream", "Black"]
    },


    /* ---------- HANDBAGS — 10 PRODUCTS ---------- */

    {
        id: "hb001",
        name: "Aurelia Structured Tote",
        category: "Handbags",
        price: 195000,
        image: "assets/images/handbags/hb1.jpg",
        tag: "Bestseller",
        description: "A structured tote designed for elegant everyday use.",
        colours: ["Black", "Tan", "Cream"]
    },
    {
        id: "hb002",
        name: "Mini Evening Clutch",
        category: "Handbags",
        price: 115000,
        image: "assets/images/handbags/hb2.jpg",
        tag: "Evening",
        description: "A compact clutch for refined evening styling.",
        colours: ["Black", "Gold", "Silver"]
    },
    {
        id: "hb003",
        name: "The Crescent Shoulder Bag",
        category: "Handbags",
        price: 165000,
        image: "assets/images/handbags/hb3.jpg",
        tag: "Trending",
        description: "A contemporary shoulder bag with a distinctive silhouette.",
        colours: ["Brown", "Black", "Cream"]
    },
    {
        id: "hb004",
        name: "Luxe Everyday Satchel",
        category: "Handbags",
        price: 175000,
        image: "assets/images/handbags/hb4.jpg",
        tag: "Everyday",
        description: "A versatile satchel for everyday sophistication.",
        colours: ["Tan", "Black", "Burgundy"]
    },
    {
        id: "hb005",
        name: "Pearl Detail Top Handle",
        category: "Handbags",
        price: 185000,
        image: "assets/images/handbags/hb5.jpg",
        tag: "Exclusive",
        description: "A distinctive top-handle bag with delicate detailing.",
        colours: ["Ivory", "Black", "Champagne"]
    },
    {
        id: "hb006",
        name: "Weekend Travel Holdall",
        category: "Handbags",
        price: 245000,
        image: "assets/images/handbags/hb6.jpg",
        tag: "Travel",
        description: "A spacious holdall for stylish weekend travel.",
        colours: ["Brown", "Black", "Tan"]
    },
    {
        id: "hb007",
        name: "Soft Leather Hobo",
        category: "Handbags",
        price: 155000,
        image: "assets/images/handbags/hb7.jpg",
        tag: "Premium",
        description: "A relaxed hobo bag with a refined appearance.",
        colours: ["Black", "Chocolate", "Cream"]
    },
    {
        id: "hb008",
        name: "Velora Box Bag",
        category: "Handbags",
        price: 205000,
        image: "assets/images/handbags/hb8.jpg",
        tag: "Signature",
        description: "A structured box bag from the Velora collection.",
        colours: ["Black", "Gold", "Ivory"]
    },
    {
        id: "hb009",
        name: "Chain Accent Crossbody",
        category: "Handbags",
        price: 135000,
        image: "assets/images/handbags/hb9.jpg",
        tag: "Modern",
        description: "A compact crossbody with polished chain detailing.",
        colours: ["Black", "Gold", "Brown"]
    },
    {
        id: "hb010",
        name: "The Grand Shopper",
        category: "Handbags",
        price: 215000,
        image: "assets/images/handbags/hb10.jpg",
        tag: "Essential",
        description: "A generous shopper bag for daily essentials.",
        colours: ["Black", "Tan", "Cream"]
    },


    /* ---------- SHOES — 13 PRODUCTS ---------- */

    {
        id: "sh001",
        name: "Sculpted Leather Pumps",
        category: "Shoes",
        price: 125000,
        image: "assets/images/shoes/sh1.jpg",
        tag: "Bestseller",
        description: "Elegant pumps with a sculpted, timeless profile.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Black", "Nude", "Red"]
    },
    {
        id: "sh002",
        name: "City Luxe Sneakers",
        category: "Shoes",
        price: 145000,
        image: "assets/images/shoes/sh2.jpg",
        tag: "Trending",
        description: "Contemporary sneakers for polished everyday wear.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["White", "Black", "Cream"]
    },
    {
        id: "sh003",
        name: "Evening Strappy Heels",
        category: "Shoes",
        price: 118000,
        image: "assets/images/shoes/sh3.jpg",
        tag: "Evening",
        description: "Refined strappy heels for special occasions.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Black", "Gold", "Silver"]
    },
    {
        id: "sh004",
        name: "Classic Leather Ballet Flats",
        category: "Shoes",
        price: 95000,
        image: "assets/images/shoes/sh4.jpg",
        tag: "Classic",
        description: "Classic leather flats for timeless everyday style.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Black", "Tan", "Cream"]
    },
    {
        id: "sh005",
        name: "Satin Occasion Sandals",
        category: "Shoes",
        price: 108000,
        image: "assets/images/shoes/sh5.jpg",
        tag: "Elegant",
        description: "Satin sandals designed for elegant occasions.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Champagne", "Black", "Rose"]
    },
    {
        id: "sh006",
        name: "Modern Ankle Boots",
        category: "Shoes",
        price: 165000,
        image: "assets/images/shoes/sh6.jpg",
        tag: "Premium",
        description: "Modern ankle boots with a versatile silhouette.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Black", "Brown", "Tan"]
    },
    {
        id: "sh007",
        name: "Minimalist Ballet Flats",
        category: "Shoes",
        price: 88000,
        image: "assets/images/shoes/sh7.jpg",
        tag: "Minimal",
        description: "Minimal ballet flats for understated everyday style.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Black", "Cream", "Nude"]
    },
    {
        id: "sh008",
        name: "Velora Court Sneakers",
        category: "Shoes",
        price: 138000,
        image: "assets/images/shoes/sh8.jpg",
        tag: "Signature",
        description: "A signature sneaker with a clean court-inspired design.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["White", "Black", "Grey"]
    },
    {
        id: "sh009",
        name: "Crystal Accent Heels",
        category: "Shoes",
        price: 155000,
        image: "assets/images/shoes/sh9.jpg",
        tag: "Exclusive",
        description: "Statement heels with refined decorative accents.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Silver", "Black", "Champagne"]
    },
    {
        id: "sh010",
        name: "Weekend Luxe Slides",
        category: "Shoes",
        price: 78000,
        image: "assets/images/shoes/sh10.jpg",
        tag: "Casual",
        description: "Comfortable slides with a polished finish.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Black", "Cream", "Tan"]
    },
    {
        id: "sh011",
        name: "Premium Retro Sneakers",
        category: "Shoes",
        price: 148000,
        image: "assets/images/shoes/sh11.jpg",
        tag: "Trending",
        description: "Retro-inspired sneakers with a contemporary finish.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["White", "Brown", "Grey"]
    },
    {
        id: "sh012",
        name: "Velora Street Sneakers",
        category: "Shoes",
        price: 132000,
        image: "assets/images/shoes/sh12.jpg",
        tag: "Streetwear",
        description: "Street-inspired sneakers for modern everyday outfits.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["Black", "White", "Beige"]
    },
    {
        id: "sh013",
        name: "Signature Running Sneakers",
        category: "Shoes",
        price: 158000,
        image: "assets/images/shoes/sh13.jpg",
        tag: "Active",
        description: "A versatile sneaker designed for active everyday use.",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colours: ["White", "Black", "Grey"]
    },


    /* ---------- WATCHES — 10 PRODUCTS ---------- */

    {
        id: "wa001",
        name: "Classic Heritage Watch",
        category: "Watches",
        price: 285000,
        image: "assets/images/watches/wa1.jpg",
        tag: "Classic",
        description: "A timeless wristwatch with an elegant heritage-inspired design.",
        colours: ["Gold", "Silver", "Rose Gold"]
    },
    {
        id: "wa002",
        name: "Midnight Chronograph",
        category: "Watches",
        price: 345000,
        image: "assets/images/watches/wa2.jpg",
        tag: "Signature",
        description: "A contemporary chronograph with a refined dark dial.",
        colours: ["Black", "Silver"]
    },
    {
        id: "wa003",
        name: "Rose Gold Minimal Watch",
        category: "Watches",
        price: 265000,
        image: "assets/images/watches/wa3.jpg",
        tag: "Minimal",
        description: "A minimalist timepiece with a rose-gold finish.",
        colours: ["Rose Gold", "Gold"]
    },
    {
        id: "wa004",
        name: "Celestial Moonphase Watch",
        category: "Watches",
        price: 395000,
        image: "assets/images/watches/wa4.jpg",
        tag: "Exclusive",
        description: "An elegant timepiece inspired by celestial design.",
        colours: ["Silver", "Gold"]
    },
    {
        id: "wa005",
        name: "Imperial Gold Bracelet Watch",
        category: "Watches",
        price: 425000,
        image: "assets/images/watches/wa5.jpg",
        tag: "Luxury",
        description: "A statement bracelet watch with a polished gold appearance.",
        colours: ["Gold", "Rose Gold"]
    },
    {
        id: "wa006",
        name: "Élite Silver Dress Watch",
        category: "Watches",
        price: 315000,
        image: "assets/images/watches/wa6.jpg",
        tag: "Elegant",
        description: "A refined silver dress watch for formal styling.",
        colours: ["Silver", "Gold"]
    },
    {
        id: "wa007",
        name: "Horizon Automatic Watch",
        category: "Watches",
        price: 385000,
        image: "assets/images/watches/wa7.jpg",
        tag: "Premium",
        description: "A sophisticated automatic-inspired timepiece.",
        colours: ["Silver", "Black"]
    },
    {
        id: "wa008",
        name: "The Prestige Diamond Watch",
        category: "Watches",
        price: 495000,
        image: "assets/images/watches/wa8.jpg",
        tag: "Prestige",
        description: "A statement watch with refined decorative detailing.",
        colours: ["Gold", "Silver"]
    },
    {
        id: "wa009",
        name: "Obsidian Black Dial Watch",
        category: "Watches",
        price: 325000,
        image: "assets/images/watches/wa9.jpg",
        tag: "Modern",
        description: "A contemporary watch with a striking dark dial.",
        colours: ["Black", "Silver"]
    },
    {
        id: "wa010",
        name: "Timeless Leather Strap Watch",
        category: "Watches",
        price: 255000,
        image: "assets/images/watches/wa10.jpg",
        tag: "Timeless",
        description: "A classic timepiece finished with a leather-style strap.",
        colours: ["Brown", "Black"]
    },


    /* ---------- ACCESSORIES — 10 PRODUCTS ---------- */

    {
        id: "ac001",
        name: "Sculpted Gold Earrings",
        category: "Accessories",
        price: 48000,
        image: "assets/images/accessories/ac1.jpg",
        tag: "Statement",
        description: "Sculptural earrings designed to complete an elegant look.",
        colours: ["Gold", "Silver"]
    },
    {
        id: "ac002",
        name: "Pearl Accent Necklace",
        category: "Accessories",
        price: 65000,
        image: "assets/images/accessories/ac2.jpg",
        tag: "Elegant",
        description: "A refined necklace with delicate pearl-inspired detailing.",
        colours: ["Gold", "Silver"]
    },
    {
        id: "ac003",
        name: "Statement Sunglasses",
        category: "Accessories",
        price: 58000,
        image: "assets/images/accessories/ac3.jpg",
        tag: "Trending",
        description: "Statement sunglasses with a contemporary silhouette.",
        colours: ["Black", "Brown"]
    },
    {
        id: "ac004",
        name: "Velora Fashion Glasses",
        category: "Accessories",
        price: 52000,
        image: "assets/images/accessories/ac4.jpg",
        tag: "Signature",
        description: "Fashion frames designed for a polished everyday look.",
        colours: ["Black", "Gold", "Tortoiseshell"]
    },
    {
        id: "ac005",
        name: "Signature Leather Belt",
        category: "Accessories",
        price: 72000,
        image: "assets/images/accessories/ac5.jpg",
        tag: "Essential",
        description: "A versatile belt with a refined finish.",
        colours: ["Black", "Brown", "Tan"]
    },
    {
        id: "ac006",
        name: "Crystal Embellished Bracelet",
        category: "Accessories",
        price: 68000,
        image: "assets/images/accessories/ac6.jpg",
        tag: "Exclusive",
        description: "A polished bracelet with delicate decorative accents.",
        colours: ["Silver", "Gold"]
    },
    {
        id: "ac007",
        name: "Luxe Silk Scarf",
        category: "Accessories",
        price: 55000,
        image: "assets/images/accessories/ac7.jpg",
        tag: "Premium",
        description: "A versatile scarf for elegant styling.",
        colours: ["Rose", "Blue", "Cream"]
    },
    {
        id: "ac008",
        name: "Minimalist Gold Pendant",
        category: "Accessories",
        price: 62000,
        image: "assets/images/accessories/ac8.jpg",
        tag: "Minimal",
        description: "A minimalist pendant for understated elegance.",
        colours: ["Gold", "Silver"]
    },
    {
        id: "ac009",
        name: "Heritage Leather Wallet",
        category: "Accessories",
        price: 78000,
        image: "assets/images/accessories/ac9.jpg",
        tag: "Classic",
        description: "A practical wallet with a timeless appearance.",
        colours: ["Black", "Brown", "Tan"]
    },
    {
        id: "ac010",
        name: "Sculpted Metal Cuff",
        category: "Accessories",
        price: 59000,
        image: "assets/images/accessories/ac10.jpg",
        tag: "Statement",
        description: "A sculptural cuff bracelet with a modern finish.",
        colours: ["Gold", "Silver"]
    },


    /* ---------- BEAUTY — 10 PRODUCTS ---------- */

    {
        id: "be001",
        name: "Velora Radiance Eau de Parfum",
        category: "Beauty",
        price: 95000,
        image: "assets/images/beauty/be1.jpg",
        tag: "Signature",
        description: "A signature fragrance from the Velora beauty collection."
    },
    {
        id: "be002",
        name: "Lumière Luxury Body Lotion",
        category: "Beauty",
        price: 38000,
        image: "assets/images/beauty/be2.jpg",
        tag: "Luxury",
        description: "A luxurious body-care essential for everyday routines."
    },
    {
        id: "be003",
        name: "Velvet Rose Lip Colour",
        category: "Beauty",
        price: 22000,
        image: "assets/images/beauty/be3.jpg",
        tag: "Beauty",
        description: "A refined lip colour from the Velora beauty edit."
    },
    {
        id: "be004",
        name: "Golden Hour Highlighter",
        category: "Beauty",
        price: 28000,
        image: "assets/images/beauty/be4.jpg",
        tag: "Glow",
        description: "A luminous highlighter for a radiant makeup finish."
    },
    {
        id: "be005",
        name: "Silk Touch Face Powder",
        category: "Beauty",
        price: 26000,
        image: "assets/images/beauty/be5.jpg",
        tag: "Essential",
        description: "A refined face powder for a polished makeup look."
    },
    {
        id: "be006",
        name: "Pure Glow Facial Serum",
        category: "Beauty",
        price: 42000,
        image: "assets/images/beauty/be6.jpg",
        tag: "Skincare",
        description: "A facial serum for a simple, considered skincare routine."
    },
    {
        id: "be007",
        name: "Signature Beauty Brush Set",
        category: "Beauty",
        price: 35000,
        image: "assets/images/beauty/be7.jpg",
        tag: "Collection",
        description: "A coordinated brush set for makeup application."
    },
    {
        id: "be008",
        name: "Cashmere Soft Body Mist",
        category: "Beauty",
        price: 32000,
        image: "assets/images/beauty/be8.jpg",
        tag: "Fresh",
        description: "A light body mist from the Velora beauty collection."
    },
    {
        id: "be009",
        name: "Éclat Hydrating Face Cream",
        category: "Beauty",
        price: 39000,
        image: "assets/images/beauty/be9.jpg",
        tag: "Skincare",
        description: "A hydrating face cream for everyday skincare."
    },
    {
        id: "be010",
        name: "Velora Essentials Gift Set",
        category: "Beauty",
        price: 115000,
        image: "assets/images/beauty/be10.jpg",
        tag: "Gift Set",
        description: "A curated gift set from the Velora beauty collection."
    }

];


/* =========================================================
   3. GLOBAL STATE
   ========================================================= */

const VELORA_THEMES = [
    "ivory",
    "midnight",
    "emerald",
    "rose",
    "ocean"
];

let currentTheme = VELORA_CONFIG.defaultTheme;
let currentCurrency = VELORA_CONFIG.defaultCurrency;
let cart = loadCart();


/* =========================================================
   4. GENERAL HELPERS
   ========================================================= */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


function formatPrice(amount, currency = currentCurrency) {
    const safeAmount = Number(amount) || 0;

    if (currency === "USD") {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 2
        }).format(safeAmount / VELORA_CONFIG.exchangeRate);
    }

    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(safeAmount);
}


function formatDualPrice(amount) {
    const naira = formatPrice(amount, "NGN");
    const dollars = formatPrice(amount, "USD");

    return `
        <span class="price-main">${naira}</span>
        <span class="price-secondary">${dollars}</span>
    `;
}


function getProductById(id) {
    return PRODUCTS.find(product => product.id === id);
}


function getQueryParameter(name) {
    return new URLSearchParams(window.location.search).get(name);
}


function showMessage(element, message, type = "info") {
    if (!element) return;

    element.textContent = message;
    element.className = `form-message ${type}`;
}


/* =========================================================
   5. THEME SYSTEM
   ========================================================= */

function loadTheme() {
    const savedTheme = localStorage.getItem(VELORA_CONFIG.themeKey);

    currentTheme = VELORA_THEMES.includes(savedTheme)
        ? savedTheme
        : VELORA_CONFIG.defaultTheme;

    applyTheme(currentTheme);
}


function applyTheme(theme) {
    if (!VELORA_THEMES.includes(theme)) return;

    currentTheme = theme;

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem(VELORA_CONFIG.themeKey, theme);

    document.querySelectorAll("[data-theme-choice]").forEach(button => {
        const selected = button.dataset.themeChoice === theme;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
}


function setupThemeControls() {
    document.querySelectorAll("[data-theme-choice]").forEach(button => {
        button.addEventListener("click", () => {
            applyTheme(button.dataset.themeChoice);
        });
    });
}


/* =========================================================
   6. CURRENCY SYSTEM
   ========================================================= */

function loadCurrency() {
    const savedCurrency = localStorage.getItem(VELORA_CONFIG.currencyKey);

    currentCurrency = ["NGN", "USD"].includes(savedCurrency)
        ? savedCurrency
        : VELORA_CONFIG.defaultCurrency;

    updateCurrencyControls();
}


function setCurrency(currency) {
    if (!["NGN", "USD"].includes(currency)) return;

    currentCurrency = currency;

    localStorage.setItem(VELORA_CONFIG.currencyKey, currency);

    updateCurrencyControls();
    refreshRenderedPrices();
}


function updateCurrencyControls() {
    document.querySelectorAll("[data-currency-choice]").forEach(button => {
        const selected = button.dataset.currencyChoice === currentCurrency;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
}


function setupCurrencyControls() {
    document.querySelectorAll("[data-currency-choice]").forEach(button => {
        button.addEventListener("click", () => {
            setCurrency(button.dataset.currencyChoice);
        });
    });
}


function refreshRenderedPrices() {
    document.querySelectorAll("[data-price-id]").forEach(element => {
        const product = getProductById(element.dataset.priceId);

        if (product) {
            element.innerHTML = formatDualPrice(product.price);
        }
    });

    renderFeaturedProducts();
    renderProductGrid();
    renderProductDetails();
    renderCart();
}


/* =========================================================
   7. PRODUCT CARD
   ========================================================= */

function createProductCard(product) {
    return `
        <article class="product-card">

            <a
                class="product-image-link"
                href="product.html?id=${encodeURIComponent(product.id)}"
                aria-label="View ${escapeHTML(product.name)}"
            >
                <div class="product-image-wrap">
                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='assets/images/product-placeholder.jpg';"
                    >
                </div>
            </a>

            <div class="product-info">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h3>
                    <a href="product.html?id=${encodeURIComponent(product.id)}">
                        ${escapeHTML(product.name)}
                    </a>
                </h3>

                <div
                    class="product-price"
                    data-price-id="${escapeHTML(product.id)}"
                >
                    ${formatDualPrice(product.price)}
                </div>

                <button
                    class="add-to-cart-btn"
                    type="button"
                    data-add-cart="${escapeHTML(product.id)}"
                >
                    Add to Bag
                </button>

            </div>

        </article>
    `;
}


/* =========================================================
   8. FEATURED PRODUCTS
   ========================================================= */

function renderFeaturedProducts() {
    const container = document.getElementById("featuredProducts");

    if (!container) return;

    const featured = PRODUCTS.filter(product =>
        ["Bestseller", "Signature", "Exclusive", "Trending"].includes(product.tag)
    ).slice(0, 8);

    container.innerHTML = featured.map(createProductCard).join("");
}


/* =========================================================
   9. SHOP PAGE — SEARCH, FILTER AND SORT
   ========================================================= */

function syncCategoryFilter() {
    const filter = document.getElementById("categoryFilter");

    if (!filter) return;

    const categories = [
        "All",
        "Clothing",
        "Handbags",
        "Shoes",
        "Watches",
        "Accessories",
        "Beauty"
    ];

    const currentValue = filter.value;

    filter.innerHTML = categories.map(category => {
        const value = category === "All" ? "" : category;

        return `
            <option value="${escapeHTML(value)}">
                ${escapeHTML(category)}
            </option>
        `;
    }).join("");

    const requestedCategory = getQueryParameter("category");

    if (categories.includes(requestedCategory)) {
        filter.value = requestedCategory === "All" ? "" : requestedCategory;
    } else if (categories.includes(currentValue)) {
        filter.value = currentValue === "All" ? "" : currentValue;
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

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    if (sortValue === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortValue === "newest") {
        filtered.reverse();
    }

    return filtered;
}


function renderProductGrid() {
    const grid = document.getElementById("productGrid");

    if (!grid) return;

    const products = getFilteredProducts();

    grid.innerHTML = products.length
        ? products.map(createProductCard).join("")
        : `
            <div class="empty-state">
                <h3>No products found</h3>
                <p>Try another search or category.</p>
            </div>
        `;

    const count = document.getElementById("productCount");

    if (count) {
        count.textContent = `${products.length} products`;
    }
}


function setupShopControls() {
    syncCategoryFilter();

    const search = document.getElementById("productSearch");
    const category = document.getElementById("categoryFilter");
    const sort = document.getElementById("sortProducts");

    if (search) {
        search.addEventListener("input", renderProductGrid);
    }

    if (category) {
        category.addEventListener("change", renderProductGrid);
    }

    if (sort) {
        sort.addEventListener("change", renderProductGrid);
    }

    renderProductGrid();
}


/* =========================================================
   10. CART STORAGE
   ========================================================= */

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem(VELORA_CONFIG.cartKey)
        );

        if (!Array.isArray(savedCart)) return [];

        return savedCart
            .filter(item =>
                item &&
                typeof item.id === "string" &&
                getProductById(item.id)
            )
            .map(item => ({
                id: item.id,
                quantity: Math.max(1, Math.min(99, Number(item.quantity) || 1)),
                size: item.size || "",
                colour: item.colour || ""
            }));

    } catch (error) {
        console.warn("VELORA: Could not load saved cart.", error);
        return [];
    }
}


function saveCart() {
    localStorage.setItem(
        VELORA_CONFIG.cartKey,
        JSON.stringify(cart)
    );

    updateCartCount();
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


/* =========================================================
   11. ADDING AND REMOVING PRODUCTS
   ========================================================= */

function addToCart(id, quantity = 1, size = "", colour = "") {
    const product = getProductById(id);

    if (!product) return;

    const safeQuantity = Math.max(
        1,
        Math.min(99, Number(quantity) || 1)
    );

    const existingItem = cart.find(item =>
        item.id === id &&
        item.size === size &&
        item.colour === colour
    );

    if (existingItem) {
        existingItem.quantity = Math.min(
            99,
            existingItem.quantity + safeQuantity
        );
    } else {
        cart.push({
            id,
            quantity: safeQuantity,
            size,
            colour
        });
    }

    saveCart();
    renderCart();

    alert(`${product.name} added to your bag.`);
}


function removeFromCart(index) {
    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);

    saveCart();
    renderCart();
}


function changeCartQuantity(index, quantity) {
    if (!cart[index]) return;

    const safeQuantity = Math.max(
        1,
        Math.min(99, Number(quantity) || 1)
    );

    cart[index].quantity = safeQuantity;

    saveCart();
    renderCart();
}


/* =========================================================
   12. CART TOTALS
   ========================================================= */

function getCartSubtotal() {
    return cart.reduce((total, item) => {
        const product = getProductById(item.id);

        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}


/* =========================================================
   13. CART PAGE
   ========================================================= */

function renderCart() {
    const container = document.getElementById("cartItems");

    if (!container) return;

    if (!cart.length) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>Your shopping bag is empty</h3>
                <p>Discover something special in the VELORA collection.</p>
                <a href="shop.html" class="primary-btn">Explore Collection</a>
            </div>
        `;
    } else {
        container.innerHTML = cart.map((item, index) => {
            const product = getProductById(item.id);

            if (!product) return "";

            return `
                <article class="cart-item">

                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        onerror="this.onerror=null;this.src='assets/images/product-placeholder.jpg';"
                    >

                    <div class="cart-item-info">

                        <h3>${escapeHTML(product.name)}</h3>

                        <p>${escapeHTML(product.category)}</p>

                        ${item.size
                            ? `<p>Size: ${escapeHTML(item.size)}</p>`
                            : ""
                        }

                        ${item.colour
                            ? `<p>Colour: ${escapeHTML(item.colour)}</p>`
                            : ""
                        }

                        <div class="cart-item-price">
                            ${formatDualPrice(product.price)}
                        </div>

                        <label>
                            Quantity
                            <input
                                type="number"
                                min="1"
                                max="99"
                                value="${item.quantity}"
                                data-cart-quantity="${index}"
                            >
                        </label>

                        <button
                            type="button"
                            class="remove-cart-btn"
                            data-remove-cart="${index}"
                        >
                            Remove
                        </button>

                    </div>

                    <div class="cart-item-total">
                        ${formatDualPrice(product.price * item.quantity)}
                    </div>

                </article>
            `;
        }).join("");
    }

    const subtotal = getCartSubtotal();

    const subtotalElement = document.getElementById("cartSubtotal");
    const totalElement = document.getElementById("cartTotal");

    if (subtotalElement) {
        subtotalElement.innerHTML = formatDualPrice(subtotal);
    }

    if (totalElement) {
        totalElement.innerHTML = formatDualPrice(subtotal);
    }

    updateCartCount();
}


/* =========================================================
   14. PRODUCT DETAILS PAGE
   ========================================================= */

function renderProductDetails() {
    const container = document.getElementById("productDetails");

    if (!container) return;

    const productId = getQueryParameter("id");
    const product = getProductById(productId);

    if (!product) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>Product not found</h2>
                <p>This product may no longer be available.</p>
                <a href="shop.html">Return to Shop</a>
            </div>
        `;

        return;
    }

    const sizes = product.sizes || [];
    const colours = product.colours || [];

    container.innerHTML = `
        <div class="product-detail-layout">

            <div class="product-detail-image">
                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    onerror="this.onerror=null;this.src='assets/images/product-placeholder.jpg';"
                >
            </div>

            <div class="product-detail-info">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h1>${escapeHTML(product.name)}</h1>

                <div class="product-detail-price">
                    ${formatDualPrice(product.price)}
                </div>

                <p>${escapeHTML(product.description)}</p>

                ${sizes.length ? `
                    <label for="detailSize">Select Size</label>
                    <select id="detailSize">
                        <option value="">Choose a size</option>
                        ${sizes.map(size => `
                            <option value="${escapeHTML(size)}">
                                ${escapeHTML(size)}
                            </option>
                        `).join("")}
                    </select>
                ` : ""}

                ${colours.length ? `
                    <label for="detailColour">Select Colour</label>
                    <select id="detailColour">
                        <option value="">Choose a colour</option>
                        ${colours.map(colour => `
                            <option value="${escapeHTML(colour)}">
                                ${escapeHTML(colour)}
                            </option>
                        `).join("")}
                    </select>
                ` : ""}

                <label for="detailQuantity">Quantity</label>
                <input
                    type="number"
                    id="detailQuantity"
                    min="1"
                    max="99"
                    value="1"
                >

                <button
                    type="button"
                    id="detailAddToCart"
                    class="primary-btn"
                    data-product-id="${escapeHTML(product.id)}"
                >
                    Add to Bag
                </button>

            </div>

        </div>
    `;
}


function addProductDetailsToCart() {
    const button = document.getElementById("detailAddToCart");

    if (!button) return;

    const id = button.dataset.productId;

    const quantityInput = document.getElementById("detailQuantity");
    const sizeInput = document.getElementById("detailSize");
    const colourInput = document.getElementById("detailColour");

    const product = getProductById(id);

    if (!product) return;

    const size = sizeInput ? sizeInput.value : "";
    const colour = colourInput ? colourInput.value : "";

    if (product.sizes && !size) {
        alert("Please select a size.");
        return;
    }

    if (product.colours && !colour) {
        alert("Please select a colour.");
        return;
    }

    const quantity = quantityInput
        ? quantityInput.value
        : 1;

    addToCart(id, quantity, size, colour);
}


/* =========================================================
   15. CHECKOUT SUMMARY
   ========================================================= */

function renderCheckoutSummary() {
    const container = document.getElementById("checkoutSummary");

    if (!container) return;

    if (!cart.length) {
        container.innerHTML = `
            <p>Your shopping bag is currently empty.</p>
            <a href="shop.html">Continue Shopping</a>
        `;

        return;
    }

    const itemsHTML = cart.map(item => {
        const product = getProductById(item.id);

        if (!product) return "";

        return `
            <div class="checkout-item">
                <span>
                    ${escapeHTML(product.name)}
                    × ${item.quantity}
                </span>

                <strong>
                    ${formatPrice(product.price * item.quantity)}
                </strong>
            </div>
        `;
    }).join("");

    container.innerHTML = `
        <div class="checkout-items">
            ${itemsHTML}
        </div>

        <div class="checkout-total">
            <span>Subtotal</span>
            <strong>${formatDualPrice(getCartSubtotal())}</strong>
        </div>

        <p class="checkout-notice">
            This is a demonstration checkout. No payment will be processed.
        </p>
    `;
}


/* =========================================================
   16. CHECKOUT FORM — DEMONSTRATION ONLY
   ========================================================= */

function setupCheckout() {
    const form = document.getElementById("checkoutForm");

    if (!form) return;

    renderCheckoutSummary();

    form.addEventListener("submit", event => {
        event.preventDefault();

        const message = document.getElementById("checkoutMessage");

        if (!cart.length) {
            showMessage(
                message,
                "Your shopping bag is empty.",
                "error"
            );

            return;
        }

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        showMessage(
            message,
            "Demo checkout completed for this session. No real order was submitted and no payment was processed.",
            "success"
        );

        /*
           IMPORTANT:
           This demonstration does not send customer information,
           submit an order, charge a card, or contact VELORA.
           A secure backend and payment provider are required
           before real checkout can be enabled.
        */
    });
}


/* =========================================================
   17. NEWSLETTER FORM
   ========================================================= */

function setupNewsletter() {
    const form = document.getElementById("newsletterForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const emailInput = document.getElementById("newsletterEmail");
        const message = document.getElementById("newsletterMessage");

        if (!emailInput || !emailInput.checkValidity()) {
            if (emailInput) emailInput.reportValidity();
            return;
        }

        showMessage(
            message,
            "Thank you for your interest in VELORA. Newsletter delivery is not connected yet.",
            "success"
        );

        form.reset();
    });
}


/* =========================================================
   18. CONTACT FORM
   ========================================================= */

function setupContactForm() {
    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const message = document.getElementById("contactMessage");

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        showMessage(
            message,
            "Thank you for contacting VELORA. This demonstration form is not connected to email delivery yet.",
            "success"
        );

        form.reset();
    });
}


/* =========================================================
   19. MOBILE NAVIGATION
   ========================================================= */

function setupMobileNavigation() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");

        toggle.classList.toggle("active", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
            toggle.classList.remove("active");
            toggle.setAttribute("aria-expanded", "false");
        });
    });
}


/* =========================================================
   20. GLOBAL BUTTON HANDLERS
   ========================================================= */

function setupGlobalClickHandlers() {
    document.addEventListener("click", event => {

        /* Add to cart buttons */

        const addButton = event.target.closest("[data-add-cart]");

        if (addButton) {
            event.preventDefault();

            addToCart(addButton.dataset.addCart);

            return;
        }


        /* Remove cart buttons */

        const removeButton = event.target.closest("[data-remove-cart]");

        if (removeButton) {
            event.preventDefault();

            removeFromCart(
                Number(removeButton.dataset.removeCart)
            );

            return;
        }


        /* Product details add-to-cart button */

        if (event.target.closest("#detailAddToCart")) {
            event.preventDefault();

            addProductDetailsToCart();
        }
    });


    /* Cart quantity changes */

    document.addEventListener("change", event => {
        const quantityInput = event.target.closest("[data-cart-quantity]");

        if (!quantityInput) return;

        changeCartQuantity(
            Number(quantityInput.dataset.cartQuantity),
            quantityInput.value
        );
    });
}


/* =========================================================
   21. CURRENT YEAR
   ========================================================= */

function updateCurrentYear() {
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}


/* =========================================================
   22. IMAGE FALLBACK
   ========================================================= */

function setupImageFallbacks() {
    document.querySelectorAll("img").forEach(image => {
        image.addEventListener("error", () => {
            if (image.dataset.fallbackApplied) return;

            image.dataset.fallbackApplied = "true";

            image.src = "assets/images/product-placeholder.jpg";
        });
    });
}


/* =========================================================
   23. WEBSITE INITIALIZATION
   ========================================================= */

function initializeVelora() {
    loadTheme();
    loadCurrency();

    setupThemeControls();
    setupCurrencyControls();

    renderFeaturedProducts();

    setupShopControls();

    renderProductDetails();
    renderCart();
    renderCheckoutSummary();

    setupCheckout();
    setupNewsletter();
    setupContactForm();

    setupMobileNavigation();
    setupGlobalClickHandlers();

    updateCartCount();
    updateCurrentYear();

    setupImageFallbacks();

    console.log("VELORA website initialized successfully.");
    console.log(`Catalogue loaded: ${PRODUCTS.length} products.`);
}


/* =========================================================
   24. START WEBSITE
   ========================================================= */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeVelora);
} else {
    initializeVelora();
}


/* =========================================================
   END OF VELORA SCRIPT
   ========================================================= */
