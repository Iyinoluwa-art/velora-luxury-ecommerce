9 )/* =========================================================
   VELORA — PREMIUM LUXURY E-COMMERCE
   Main storefront interactions and product catalogue
   Currency reference: ₦1,500 = US$1 (configured, not live)
   ========================================================= */

"use strict";

const VELORA_CONFIG = {
    exchangeRate: 1500,
    cartKey: "velora_cart_v1",
    themeKey: "velora_theme_v1",
    currencyKey: "velora_currency_v1",
    defaultTheme: "ivory",
    defaultCurrency: "NGN"
};

const THEMES = {
    ivory: "Ivory & Champagne Gold",
    midnight: "Midnight Black & Gold",
    emerald: "Emerald Green & Cream",
    rose: "Rose & Cocoa",
    ocean: "Ocean Blue & Silver"
};

const PRODUCTS = [
    // Clothing (10)
    {id:"cl001",name:"The Sculpted Evening Dress",category:"Clothing",price:285000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A refined evening silhouette with elegant tailoring and a timeless finish.",colours:["Black","Champagne"],sizes:["XS","S","M","L","XL"]},
    {id:"cl002",name:"Silk Satin Occasion Gown",category:"Clothing",price:320000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Fluid satin styling for formal evenings and special occasions.",colours:["Ivory","Rose"],sizes:["XS","S","M","L","XL"]},
    {id:"cl003",name:"Tailored Luxe Blazer",category:"Clothing",price:195000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A polished wardrobe staple with clean lines and a structured fit.",colours:["Black","Cream"],sizes:["S","M","L","XL"]},
    {id:"cl004",name:"Cashmere Blend Knit",category:"Clothing",price:145000,tag:"Premium",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Soft-touch knitwear made for elevated everyday dressing.",colours:["Cream","Camel"],sizes:["S","M","L","XL"]},
    {id:"cl005",name:"Modern Wide-Leg Trousers",category:"Clothing",price:125000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Elegant wide-leg trousers with a versatile tailored profile.",colours:["Black","Stone"],sizes:["XS","S","M","L","XL"]},
    {id:"cl006",name:"Signature Linen Set",category:"Clothing",price:180000,tag:"Resort",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A coordinated linen-inspired look for relaxed luxury styling.",colours:["Sand","White"],sizes:["S","M","L","XL"]},
    {id:"cl007",name:"The Heritage Trench Coat",category:"Clothing",price:350000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A classic outerwear statement with a refined modern attitude.",colours:["Camel","Black"],sizes:["S","M","L","XL"]},
    {id:"cl008",name:"Minimalist Column Skirt",category:"Clothing",price:110000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A clean, versatile skirt designed to pair effortlessly.",colours:["Black","Ivory"],sizes:["XS","S","M","L"]},
    {id:"cl009",name:"Velora Statement Blouse",category:"Clothing",price:98000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A statement blouse with delicate details and elegant drape.",colours:["Cream","Rose"],sizes:["XS","S","M","L","XL"]},
    {id:"cl010",name:"Luxury Knit Polo",category:"Clothing",price:85000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A refined knit polo for smart casual occasions.",colours:["Navy","Cream"],sizes:["S","M","L","XL"]},

    // Handbags (10)
    {id:"hb001",name:"Aurelia Structured Tote",category:"Handbags",price:490000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A structured everyday tote with a timeless luxury-inspired profile.",colours:["Black","Tan"],sizes:["One Size"]},
    {id:"hb002",name:"Mini Evening Clutch",category:"Handbags",price:185000,tag:"Evening",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A compact clutch designed to finish evening looks beautifully.",colours:["Gold","Black"],sizes:["One Size"]},
    {id:"hb003",name:"The Crescent Shoulder Bag",category:"Handbags",price:295000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A sculptural shoulder bag with a sleek curved silhouette.",colours:["Cocoa","Cream"],sizes:["One Size"]},
    {id:"hb004",name:"Luxe Everyday Satchel",category:"Handbags",price:365000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A versatile satchel with a polished, spacious design.",colours:["Black","Tan"],sizes:["One Size"]},
    {id:"hb005",name:"Pearl Detail Top Handle",category:"Handbags",price:420000,tag:"Statement",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A sophisticated top-handle bag with subtle statement detailing.",colours:["Ivory","Black"],sizes:["One Size"]},
    {id:"hb006",name:"Weekend Travel Holdall",category:"Handbags",price:550000,tag:"Travel",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A spacious travel companion with understated luxury styling.",colours:["Brown","Black"],sizes:["One Size"]},
    {id:"hb007",name:"Soft Leather Hobo",category:"Handbags",price:310000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A relaxed, softly shaped bag for daily elegance.",colours:["Cocoa","Black"],sizes:["One Size"]},
    {id:"hb008",name:"Velora Box Bag",category:"Handbags",price:390000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A clean geometric bag that adds structure to any outfit.",colours:["Cream","Gold"],sizes:["One Size"]},
    {id:"hb009",name:"Chain Accent Crossbody",category:"Handbags",price:225000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A compact crossbody with a refined chain accent.",colours:["Black","Rose"],sizes:["One Size"]},
    {id:"hb010",name:"The Grand Shopper",category:"Handbags",price:275000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A roomy shopper designed for practical, elevated everyday use.",colours:["Tan","Navy"],sizes:["One Size"]},

    // Shoes (10)
    {id:"sh001",name:"Sculpted Leather Pumps",category:"Shoes",price:245000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A sleek pump with a refined silhouette for formal styling.",colours:["Black","Nude"],sizes:["36","37","38","39","40","41"]},
    {id:"sh002",name:"City Luxe Sneakers",category:"Shoes",price:185000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Contemporary everyday sneakers with a clean premium look.",colours:["White","Black"],sizes:["36","37","38","39","40","41","42"]},
    {id:"sh003",name:"Evening Strappy Heels",category:"Shoes",price:215000,tag:"Evening",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Elegant strappy heels for celebrations and special events.",colours:["Gold","Black"],sizes:["36","37","38","39","40"]},
    {id:"sh004",name:"Classic Leather Loafers",category:"Shoes",price:195000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A timeless loafer with smart, understated styling.",colours:["Brown","Black"],sizes:["38","39","40","41","42","43"]},
    {id:"sh005",name:"Satin Occasion Sandals",category:"Shoes",price:175000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Dress sandals with a graceful finish for special occasions.",colours:["Rose","Black"],sizes:["36","37","38","39","40"]},
    {id:"sh006",name:"Modern Ankle Boots",category:"Shoes",price:265000,tag:"Seasonal",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Versatile ankle boots with a contemporary profile.",colours:["Black","Cocoa"],sizes:["36","37","38","39","40","41"]},
    {id:"sh007",name:"Minimalist Ballet Flats",category:"Shoes",price:135000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Lightweight flats for understated everyday elegance.",colours:["Cream","Black"],sizes:["36","37","38","39","40"]},
    {id:"sh008",name:"Velora Court Sneakers",category:"Shoes",price:205000,tag:"Premium",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",description:"A refined court-inspired sneaker with modern styling.",colours:["White","Navy"],sizes:["36","37","38","39","40","41","42"]},
    {id:"sh009",name:"Crystal Accent Heels",category:"Shoes",price:285000,tag:"Statement",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A striking occasion heel with sparkling accent details.",colours:["Silver","Black"],sizes:["36","37","38","39","40"]},
    {id:"sh010",name:"Weekend Luxe Slides",category:"Shoes",price:95000,tag:"Resort",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Relaxed slides with a clean luxury-inspired finish.",colours:["Cream","Black"],sizes:["36","37","38","39","40","41"]},

    // Watches (10)
    {id:"wa001",name:"Classic Heritage Watch",category:"Watches",price:325000,tag:"Signature",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",description:"A classic wristwatch with elegant detailing.",colours:["Gold","Silver"],sizes:["One Size"]},
    {id:"wa002",name:"Midnight Chronograph",category:"Watches",price:450000,tag:"Premium",image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",description:"A bold chronograph-inspired timepiece.",colours:["Black","Silver"],sizes:["One Size"]},
    {id:"wa003",name:"Rose Gold Minimal Watch",category:"Watches",price:295000,tag:"New",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",description:"Minimalist styling with a warm rose-gold finish.",colours:["Rose Gold"],sizes:["One Size"]},
    {id:"wa004",name:"Executive Leather Watch",category:"Watches",price:375000,tag:"Essential",image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",description:"A refined watch with a classic leather strap.",colours:["Brown","Black"],sizes:["One Size"]},
    {id:"wa005",name:"Silver Mesh Timepiece",category:"Watches",price:265000,tag:"Essential",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",description:"A versatile mesh-strap design for modern styling.",colours:["Silver"],sizes:["One Size"]},
    {id:"wa006",name:"The Gold Signature",category:"Watches",price:420000,tag:"Statement",image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",description:"A statement watch with gold-tone detailing.",colours:["Gold"],sizes:["One Size"]},
    {id:"wa007",name:"Modern Square Watch",category:"Watches",price:285000,tag:"Contemporary",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",description:"A contemporary square watch with clean design.",colours:["Black","Silver"],sizes:["One Size"]},
    {id:"wa008",name:"Luxe Everyday Watch",category:"Watches",price:235000,tag:"Essential",image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",description:"A versatile everyday timepiece with subtle elegance.",colours:["Navy","Silver"],sizes:["One Size"]},
    {id:"wa009",name:"Diamond Look Dress Watch",category:"Watches",price:395000,tag:"Evening",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",description:"An elegant dress-watch style with sparkling details.",colours:["Silver","Gold"],sizes:["One Size"]},
    {id:"wa010",name:"Velora Sport Luxe Watch",category:"Watches",price:350000,tag:"Active",image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",description:"Sport-inspired styling with a polished finish.",colours:["Black","Navy"],sizes:["One Size"]},

    // Accessories (10)
    {id:"ac001",name:"Silk Signature Scarf",category:"Accessories",price:65000,tag:"Essential",image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85",description:"A versatile silk-inspired scarf for effortless styling.",colours:["Rose","Cream"],sizes:["One Size"]},
    {id:"ac002",name:"Sculpted Gold Earrings",category:"Accessories",price:85000,tag:"Statement",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",description:"Elegant sculptural earrings with a gold-tone finish.",colours:["Gold"],sizes:["One Size"]},
    {id:"ac003",name:"Classic Leather Belt",category:"Accessories",price:75000,tag:"Essential",image:"https://images.unsplash.com/photo-1624222247344-550fb8d7e7a3?auto=format&fit=crop&w=900&q=85",description:"A wardrobe staple with understated buckle detailing.",colours:["Black","Brown"],sizes:["S","M","L"]},
    {id:"ac004",name:"Pearl Accent Necklace",category:"Accessories",price:95000,tag:"Premium",image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",description:"A delicate necklace with pearl-inspired accents.",colours:["Gold","Silver"],sizes:["One Size"]},
    {id:"ac005",name:"Modern Leather Wallet",category:"Accessories",price:110000,tag:"Essential",image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",description:"A sleek wallet designed for everyday essentials.",colours:["Black","Tan"],sizes:["One Size"]},
    {id:"ac006",name:"Statement Sunglasses",category:"Accessories",price:125000,tag:"Seasonal",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",description:"Contemporary sunglasses with a bold, polished frame.",colours:["Black","Brown"],sizes:["One Size"]},
    {id:"ac007",name:"Minimal Gold Bracelet",category:"Accessories",price:72000,tag:"Essential",image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",description:"A minimal bracelet for understated finishing touches.",colours:["Gold"],sizes:["One Size"]},
    {id:"ac008",name:"Evening Hair Accessory",category:"Accessories",price:45000,tag:"Evening",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",description:"A refined accessory to complete special-occasion looks.",colours:["Gold","Silver"],sizes:["One Size"]},
    {id:"ac009",name:"Premium Card Holder",category:"Accessories",price:58000,tag:"Essential",image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",description:"A compact card holder with a clean modern design.",colours:["Black","Cocoa"],sizes:["One Size"]},
    {id:"ac010",name:"Velora Gift Box",category:"Accessories",price:35000,tag:"Gift",image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85",description:"A gift-ready presentation box for a thoughtful surprise.",colours:["Ivory","Gold"],sizes:["One Size"]},

    // Beauty (10)
    {id:"be001",name:"Velora Signature Eau de Parfum",category:"Beauty",price:145000,tag:"Signature",image:"https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",description:"A fragrance-inspired signature scent presentation.",colours:["Clear"],sizes:["50ml"]},
    {id:"be002",name:"Rose Ritual Body Lotion",category:"Beauty",price:38000,tag:"Essential",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",description:"A body-care staple for a soft, refreshing daily ritual.",colours:["Rose"],sizes:["200ml"]},
    {id:"be003",name:"Luxe Hydration Cream",category:"Beauty",price:52000,tag:"Premium",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",description:"A skincare-inspired hydration cream for everyday care.",colours:["Cream"],sizes:["50ml"]},
    {id:"be004",name:"Velora Lip Colour",category:"Beauty",price:25000,tag:"New",image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",description:"A statement lip colour with a polished presentation.",colours:["Rose","Berry","Nude"],sizes:["One Size"]},
    {id:"be005",name:"Gentle Cleansing Ritual",category:"Beauty",price:32000,tag:"Essential",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",description:"A gentle cleanser-inspired product for a daily skincare routine.",colours:["Clear"],sizes:["150ml"]},
    {id:"be006",name:"Silk Touch Hand Cream",category:"Beauty",price:18000,tag:"Essential",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",description:"A compact hand-care essential for everyday comfort.",colours:["Cream"],sizes:["75ml"]},
    {id:"be007",name:"Glow Essence Serum",category:"Beauty",price:62000,tag:"Premium",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",description:"A skincare-inspired serum for a refreshed beauty ritual.",colours:["Clear"],sizes:["30ml"]},
    {id:"be008",name:"Velora Beauty Gift Set",category:"Beauty",price:115000,tag:"Gift",image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85",description:"A coordinated beauty-inspired gift set presentation.",colours:["Rose"],sizes:["Gift Set"]},
    {id:"be009",name:"Velvet Finish Nail Colour",category:"Beauty",price:15000,tag:"Essential",image:"https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",description:"A polished nail-colour essential for personal styling.",colours:["Rose","Red","Nude"],sizes:["One Size"]},
    {id:"be010",name:"Everyday Beauty Pouch",category:"Beauty",price:42000,tag:"Essential",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",description:"A practical pouch to organise your daily beauty essentials.",colours:["Cream","Black"],sizes:["One Size"]}
];

function formatPrice(amount, currency = getCurrency()) {
    if (currency === "USD") {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 2
        }).format(amount / VELORA_CONFIG.exchangeRate);
    }

    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}

function getCurrency() {
    return localStorage.getItem(VELORA_CONFIG.currencyKey) || VELORA_CONFIG.defaultCurrency;
}

function setCurrency(currency) {
    if (!["NGN", "USD"].includes(currency)) return;
    localStorage.setItem(VELORA_CONFIG.currencyKey, currency);
    renderProducts();
    updateCartCount();
    updateCurrencyDisplays();
}

function getTheme() {
    return localStorage.getItem(VELORA_CONFIG.themeKey) || VELORA_CONFIG.defaultTheme;
}

function setTheme(theme) {
    if (!Object.hasOwn(THEMES, theme)) return;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(VELORA_CONFIG.themeKey, theme);
    updateThemeControls();
}

function updateThemeControls() {
    document.querySelectorAll("[data-theme-choice]").forEach(button => {
        const selected = button.dataset.themeChoice === getTheme();
        button.setAttribute("aria-pressed", String(selected));
    });
}

function updateCurrencyDisplays() {
    document.querySelectorAll("[data-currency-choice]").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.currencyChoice === getCurrency()));
    });
}


/* =========================================================
   PRODUCT DISPLAY, SEARCH, FILTERS AND SHOPPING CART
   ========================================================= */

function getProduct(id) {
    return PRODUCTS.find(product => product.id === id);
}

function createProductCard(product) {
    return `
        <article class="product-card">
            <a class="product-image" href="product.html?id=${encodeURIComponent(product.id)}">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85'">
                ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
            </a>

            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3><a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h3>
                <p class="product-price">${formatPrice(product.price)}</p>

                <button class="btn btn-outline add-to-cart"
                        type="button"
                        data-add-cart="${product.id}">
                    Add to Bag
                </button>
            </div>
        </article>
    `;
}

function renderProducts(products = PRODUCTS) {
    const featuredContainer = document.getElementById("featuredProducts");

    if (featuredContainer) {
        featuredContainer.innerHTML = products
            .slice(0, 8)
            .map(createProductCard)
            .join("");
    }

    const shopContainer = document.getElementById("shopProducts");

    if (shopContainer) {
        shopContainer.innerHTML = products
            .map(createProductCard)
            .join("");
    }

    const resultCount = document.getElementById("productResultCount");

    if (resultCount) {
        resultCount.textContent = `${products.length} products`;
    }
}

function filterProducts() {
    const searchInput = document.getElementById("productSearch");
    const categoryInput = document.getElementById("categoryFilter");
    const sortInput = document.getElementById("sortProducts");

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const category = categoryInput
        ? categoryInput.value
        : "all";

    let filtered = PRODUCTS.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            category === "all" ||
            product.category.toLowerCase() === category.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    if (sortInput) {
        switch (sortInput.value) {
            case "price-low":
                filtered.sort((a, b) => a.price - b.price);
                break;

            case "price-high":
                filtered.sort((a, b) => b.price - a.price);
                break;

            case "name":
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;

            case "newest":
                filtered.sort((a, b) => b.id.localeCompare(a.id));
                break;
        }
    }

    renderProducts(filtered);
}

function getCart() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(VELORA_CONFIG.cartKey) || "[]"
        );

        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(
        VELORA_CONFIG.cartKey,
        JSON.stringify(cart)
    );

    updateCartCount();
    renderCartPage();
}

function addToCart(productId, quantity = 1, size = "One Size", colour = "Default") {
    const product = getProduct(productId);

    if (!product) {
        showMessage("This product could not be found.", "error");
        return;
    }

    const cart = getCart();

    const existing = cart.find(item =>
        item.id === productId &&
        item.size === size &&
        item.colour === colour
    );

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            size,
            colour,
            quantity
        });
    }

    saveCart(cart);
    showMessage(`${product.name} added to your bag.`);
}

function removeFromCart(productId, size, colour) {
    const cart = getCart().filter(item =>
        !(item.id === productId &&
          item.size === size &&
          item.colour === colour)
    );

    saveCart(cart);
}

function changeCartQuantity(productId, size, colour, quantity) {
    const cart = getCart();

    const item = cart.find(item =>
        item.id === productId &&
        item.size === size &&
        item.colour === colour
    );

    if (!item) return;

    item.quantity = Math.max(1, Math.min(99, Number(quantity) || 1));

    saveCart(cart);
}

function getCartTotals() {
    const cart = getCart();

    let subtotal = 0;
    let count = 0;

    cart.forEach(item => {
        const product = getProduct(item.id);

        if (!product) return;

        subtotal += product.price * item.quantity;
        count += item.quantity;
    });

    return {
        subtotal,
        count,
        total: subtotal
    };
}

function updateCartCount() {
    const totals = getCartTotals();

    document.querySelectorAll("#cartCount, .cart-count").forEach(element => {
        element.textContent = totals.count;
    });
}

function renderCartPage() {
    const cartContainer = document.getElementById("cartItems");

    if (!cartContainer) return;

    const cart = getCart();

    if (!cart.length) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your bag is waiting.</h2>
                <p>Discover something special from the VELORA collection.</p>
                <a class="btn btn-dark" href="shop.html">Explore the Collection</a>
            </div>
        `;

        updateCartSummary();
        return;
    }

    cartContainer.innerHTML = cart.map(item => {
        const product = getProduct(item.id);

        if (!product) return "";

        return `
            <article class="cart-item">
                <img src="${product.image}" alt="${product.name}" loading="lazy">

                <div class="cart-item-info">
                    <h3>${product.name}</h3>
                    <p>${item.size} · ${item.colour}</p>
                    <p>${formatPrice(product.price)}</p>

                    <label>
                        Quantity
                        <input type="number"
                               min="1"
                               max="99"
                               value="${item.quantity}"
                               data-cart-quantity="${item.id}"
                               data-cart-size="${item.size}"
                               data-cart-colour="${item.colour}">
                    </label>

                    <button type="button"
                            class="text-link"
                            data-remove-cart="${item.id}"
                            data-remove-size="${item.size}"
                            data-remove-colour="${item.colour}">
                        Remove
                    </button>
                </div>

                <p class="cart-line-total">
                    ${formatPrice(product.price * item.quantity)}
                </p>
            </article>
        `;
    }).join("");

    updateCartSummary();
}

function updateCartSummary() {
    const totals = getCartTotals();

    const subtotalElement = document.getElementById("cartSubtotal");
    const totalElement = document.getElementById("cartTotal");

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(totals.subtotal);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(totals.total);
    }

    const checkoutButton = document.getElementById("checkoutButton");

    if (checkoutButton) {
        checkoutButton.disabled = totals.count === 0;
    }
}

function showMessage(message, type = "success") {
    let notice = document.getElementById("veloraNotice");

    if (!notice) {
        notice = document.createElement("div");
        notice.id = "veloraNotice";
        notice.className = "velora-notice";
        notice.setAttribute("role", "status");

        document.body.appendChild(notice);
    }

    notice.textContent = message;
    notice.dataset.type = type;
    notice.classList.add("visible");

    window.setTimeout(() => {
        notice.classList.remove("visible");
    }, 3500);
}

/* =========================================================
   PRODUCT DETAILS, CHECKOUT, FORMS AND INITIALIZATION
   ========================================================= */

function renderProductDetails() {
    const container = document.getElementById("productDetails");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const product = getProduct(params.get("id"));

    if (!product) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>Product unavailable</h2>
                <p>We couldn't find the item you requested.</p>
                <a class="btn btn-dark" href="shop.html">Return to Shop</a>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="product-detail-info">
            <span class="eyebrow">${product.category}</span>
            <h1>${product.name}</h1>
            <p class="product-price">${formatPrice(product.price)}</p>
            <p>${product.description}</p>

            <label for="detailSize">Size</label>
            <select id="detailSize">
                ${product.sizes.map(size =>
                    `<option value="${size}">${size}</option>`
                ).join("")}
            </select>

            <label for="detailColour">Colour</label>
            <select id="detailColour">
                ${product.colours.map(colour =>
                    `<option value="${colour}">${colour}</option>`
                ).join("")}
            </select>

            <label for="detailQuantity">Quantity</label>
            <input id="detailQuantity" type="number" min="1" max="99" value="1">

            <button class="btn btn-dark" type="button" id="detailAddToCart">
                Add to Bag
            </button>

            <p class="product-note">
                Product information and availability should be confirmed before purchase.
            </p>
        </div>
    `;

    document.getElementById("detailAddToCart").addEventListener("click", () => {
        const size = document.getElementById("detailSize").value;
        const colour = document.getElementById("detailColour").value;
        const quantity = Number(document.getElementById("detailQuantity").value);

        addToCart(product.id, Math.max(1, quantity), size, colour);
    });
}

function renderCheckout() {
    const summary = document.getElementById("checkoutSummary");

    if (!summary) return;

    const cart = getCart();

    if (!cart.length) {
        summary.innerHTML = `
            <p>Your shopping bag is empty.</p>
            <a href="shop.html" class="btn btn-dark">Shop Collection</a>
        `;
        return;
    }

    summary.innerHTML = cart.map(item => {
        const product = getProduct(item.id);

        if (!product) return "";

        return `
            <div class="checkout-item">
                <span>${product.name} × ${item.quantity}</span>
                <span>${formatPrice(product.price * item.quantity)}</span>
            </div>
        `;
    }).join("") + `
        <div class="checkout-total">
            <strong>Total</strong>
            <strong>${formatPrice(getCartTotals().total)}</strong>
        </div>
        <p class="checkout-notice">
            This is a demonstration checkout. No payment will be collected.
        </p>
    `;
}

function handleCheckout(event) {
    event.preventDefault();

    if (!getCart().length) {
        showMessage("Your shopping bag is empty.", "error");
        return;
    }

    const form = event.currentTarget;

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const orderReference = "VEL-" + Date.now().toString().slice(-8);

    showMessage(`Demo order ${orderReference} completed. No payment was processed.`);

    localStorage.removeItem(VELORA_CONFIG.cartKey);

    updateCartCount();
    renderCartPage();
    renderCheckout();

    form.reset();
}

function setupForms() {
    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!newsletterForm.checkValidity()) {
                newsletterForm.reportValidity();
                return;
            }

            const message = document.getElementById("newsletterMessage");

            if (message) {
                message.textContent =
                    "Thank you for your interest in VELORA. Newsletter subscriptions are not connected to a mailing service yet.";
            }

            showMessage("Thank you for your interest in VELORA.");
            newsletterForm.reset();
        });
    }

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            showMessage("Thank you. This demo form is not connected to email delivery yet.");

            contactForm.reset();
        });
    }

    const checkoutForm = document.getElementById("checkoutForm");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", handleCheckout);
    }
}

function setupMobileNavigation() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";

        toggle.setAttribute("aria-expanded", String(!expanded));
        nav.classList.toggle("open", !expanded);
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            toggle.setAttribute("aria-expanded", "false");
            nav.classList.remove("open");
        });
    });
}

function setupProductControls() {
    const search = document.getElementById("productSearch");
    const category = document.getElementById("categoryFilter");
    const sort = document.getElementById("sortProducts");

    if (search) {
        search.addEventListener("input", filterProducts);
    }

    if (category) {
        category.addEventListener("change", filterProducts);
    }

    if (sort) {
        sort.addEventListener("change", filterProducts);
    }

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");

    if (category && requestedCategory) {
        const option = [...category.options].find(item =>
            item.value.toLowerCase() === requestedCategory.toLowerCase()
        );

        if (option) {
            category.value = option.value;
        }
    }
}

function setupGlobalEvents() {
    document.addEventListener("click", event => {
        const addButton = event.target.closest("[data-add-cart]");

        if (addButton) {
            addToCart(addButton.dataset.addCart);
            return;
        }

        const removeButton = event.target.closest("[data-remove-cart]");

        if (removeButton) {
            removeFromCart(
                removeButton.dataset.removeCart,
                removeButton.dataset.removeSize,
                removeButton.dataset.removeColour
            );
        }
    });

    document.addEventListener("change", event => {
        const quantityInput = event.target.closest("[data-cart-quantity]");

        if (quantityInput) {
            changeCartQuantity(
                quantityInput.dataset.cartQuantity,
                quantityInput.dataset.cartSize,
                quantityInput.dataset.cartColour,
                quantityInput.value
            );
        }
    });

    document.querySelectorAll("[data-theme-choice]").forEach(button => {
        button.addEventListener("click", () => {
            setTheme(button.dataset.themeChoice);
        });
    });

    document.querySelectorAll("[data-currency-choice]").forEach(button => {
        button.addEventListener("click", () => {
            setCurrency(button.dataset.currencyChoice);
        });
    });
}

function initializeVelora() {
    setTheme(getTheme());

    updateThemeControls();
    updateCurrencyDisplays();

    renderProducts();
    renderProductDetails();
    renderCartPage();
    renderCheckout();

    updateCartCount();

    setupForms();
    setupMobileNavigation();
    setupProductControls();
    setupGlobalEvents();

    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

document.addEventListener("DOMContentLoaded", initializeVelora);