
/* =========================================================
   VELORA — PREMIUM LUXURY E-COMMERCE
   Complete Frontend JavaScript
   Product catalogue, navigation, search, filters,
   product details, cart, local storage and forms.
========================================================= */

"use strict";

/* =========================================================
   1. CONFIGURATION
========================================================= */

const VELORA_CONFIG = {
    cartStorageKey: "velora_cart_v1",

    // Supabase integration will be configured after setup.
    // Never place a Supabase service-role key in frontend code.
    supabaseUrl: "",
    supabaseAnonKey: ""
};


/* =========================================================
   2. PRODUCT DATABASE
========================================================= */

const VELORA_PRODUCTS = [
    {
        id: "velora-silk-blouse",
        name: "The Silk Signature Blouse",
        category: "Clothing",
        price: 89500,
        oldPrice: null,
        description:
            "A refined silk blouse designed for effortless sophistication. A timeless wardrobe essential with a beautifully fluid silhouette.",
        details: [
            "Premium silk-inspired fabric",
            "Elegant tailored silhouette",
            "Available in Ivory and Champagne",
            "Sizes XS, S, M, L and XL"
        ],
        colors: ["Ivory", "Champagne"],
        sizes: ["XS", "S", "M", "L", "XL"],
        image:
            "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=85",
        featured: true,
        badge: "Signature"
    },

    {
        id: "velora-tailored-blazer",
        name: "The Modern Tailored Blazer",
        category: "Clothing",
        price: 145000,
        oldPrice: null,
        description:
            "A contemporary tailored blazer that brings structure and quiet confidence to any wardrobe.",
        details: [
            "Structured premium finish",
            "Contemporary tailored fit",
            "Available in Black and Sand",
            "Sizes XS, S, M, L and XL"
        ],
        colors: ["Black", "Sand"],
        sizes: ["XS", "S", "M", "L", "XL"],
        image:
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
        featured: true,
        badge: "New Arrival"
    },

    {
        id: "velora-evening-dress",
        name: "The Evening Muse Dress",
        category: "Clothing",
        price: 168000,
        oldPrice: null,
        description:
            "An elegant occasion dress created for memorable evenings and understated glamour.",
        details: [
            "Premium eveningwear finish",
            "Elegant flowing design",
            "Available in Black and Wine",
            "Sizes XS, S, M, L and XL"
        ],
        colors: ["Black", "Wine"],
        sizes: ["XS", "S", "M", "L", "XL"],
        image:
            "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Elegant"
    },

    {
        id: "velora-classic-handbag",
        name: "The Classic Structured Handbag",
        category: "Handbags",
        price: 185000,
        oldPrice: null,
        description:
            "A structured handbag with timeless appeal, refined detailing and versatile styling.",
        details: [
            "Structured premium design",
            "Spacious everyday interior",
            "Top handle and detachable strap",
            "Available in Black and Tan"
        ],
        colors: ["Black", "Tan"],
        sizes: [],
        image:
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
        featured: true,
        badge: "Bestseller"
    },

    {
        id: "velora-mini-bag",
        name: "The Petite Evening Bag",
        category: "Handbags",
        price: 112000,
        oldPrice: null,
        description:
            "A compact evening accessory with a polished appearance and graceful proportions.",
        details: [
            "Compact luxury-inspired design",
            "Elegant evening styling",
            "Detachable shoulder strap",
            "Available in Black and Gold"
        ],
        colors: ["Black", "Gold"],
        sizes: [],
        image:
            "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Evening Edit"
    },

    {
        id: "velora-leather-tote",
        name: "The Everyday Leather Tote",
        category: "Handbags",
        price: 158000,
        oldPrice: null,
        description:
            "A versatile tote combining everyday practicality with a refined minimalist aesthetic.",
        details: [
            "Roomy everyday design",
            "Premium leather-inspired finish",
            "Comfortable shoulder handles",
            "Available in Brown and Black"
        ],
        colors: ["Brown", "Black"],
        sizes: [],
        image:
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Everyday Luxury"
    },

    {
        id: "velora-classic-heels",
        name: "The Classic Sculpted Heels",
        category: "Footwear",
        price: 98000,
        oldPrice: null,
        description:
            "Sculpted heels with an elegant profile, designed to elevate formal and occasion styling.",
        details: [
            "Elegant sculpted heel",
            "Refined pointed-toe silhouette",
            "Available in Black and Nude",
            "Sizes 36, 37, 38, 39, 40 and 41"
        ],
        colors: ["Black", "Nude"],
        sizes: ["36", "37", "38", "39", "40", "41"],
        image:
            "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85",
        featured: true,
        badge: "Classic"
    },

    {
        id: "velora-luxe-sneakers",
        name: "The Luxe Everyday Sneakers",
        category: "Footwear",
        price: 125000,
        oldPrice: null,
        description:
            "Contemporary everyday sneakers that combine understated design with versatile styling.",
        details: [
            "Contemporary low-profile design",
            "Comfort-focused construction",
            "Available in White and Cream",
            "Sizes 36, 37, 38, 39, 40, 41 and 42"
        ],
        colors: ["White", "Cream"],
        sizes: ["36", "37", "38", "39", "40", "41", "42"],
        image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Contemporary"
    },

    {
        id: "velora-leather-loafers",
        name: "The Refined Leather Loafers",
        category: "Footwear",
        price: 118000,
        oldPrice: null,
        description:
            "A polished loafer with a timeless shape for sophisticated everyday dressing.",
        details: [
            "Classic loafer silhouette",
            "Premium leather-inspired finish",
            "Available in Black and Brown",
            "Sizes 36, 37, 38, 39, 40, 41 and 42"
        ],
        colors: ["Black", "Brown"],
        sizes: ["36", "37", "38", "39", "40", "41", "42"],
        image:
            "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Timeless"
    },

    {
        id: "velora-gold-watch",
        name: "The Gold Heritage Watch",
        category: "Watches",
        price: 215000,
        oldPrice: null,
        description:
            "A sophisticated watch with a classic-inspired profile and elegant metallic finish.",
        details: [
            "Classic-inspired watch design",
            "Gold-tone finish",
            "Adjustable bracelet",
            "Presented in a premium-style box"
        ],
        colors: ["Gold"],
        sizes: [],
        image:
            "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85",
        featured: true,
        badge: "Heritage"
    },

    {
        id: "velora-minimal-watch",
        name: "The Minimalist Timepiece",
        category: "Watches",
        price: 178000,
        oldPrice: null,
        description:
            "A minimal timepiece with a clean dial and restrained design for everyday elegance.",
        details: [
            "Minimalist dial design",
            "Classic-inspired case",
            "Available in Silver and Gold",
            "Adjustable strap"
        ],
        colors: ["Silver", "Gold"],
        sizes: [],
        image:
            "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Minimal"
    },

    {
        id: "velora-silk-scarf",
        name: "The Signature Silk Scarf",
        category: "Accessories",
        price: 42000,
        oldPrice: null,
        description:
            "A versatile scarf with an elegant finish, designed to complement a curated wardrobe.",
        details: [
            "Soft premium-style finish",
            "Versatile styling accessory",
            "Available in Ivory and Burgundy",
            "One size"
        ],
        colors: ["Ivory", "Burgundy"],
        sizes: ["One Size"],
        image:
            "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Signature"
    },

    {
        id: "velora-luxe-perfume",
        name: "The Velvet Oud Fragrance",
        category: "Beauty",
        price: 68000,
        oldPrice: null,
        description:
            "A fragrance concept inspired by warm woods, soft florals and a sophisticated evening mood.",
        details: [
            "Luxury-inspired fragrance presentation",
            "Warm and sophisticated scent concept",
            "Elegant bottle design",
            "Gift-ready presentation"
        ],
        colors: [],
        sizes: ["50 ml"],
        image:
            "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Fragrance"
    },

    {
        id: "velora-beauty-set",
        name: "The Radiance Beauty Set",
        category: "Beauty",
        price: 75000,
        oldPrice: null,
        description:
            "A curated beauty-inspired set presented with a refined and elegant aesthetic.",
        details: [
            "Curated beauty-inspired presentation",
            "Elegant gift-style packaging",
            "Designed for a refined self-care experience",
            "Gift-ready presentation"
        ],
        colors: [],
        sizes: ["Set"],
        image:
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
        featured: false,
        badge: "Beauty Edit"
    }
];


/* =========================================================
   3. SHARED HELPERS
========================================================= */

const VELORA = {
    formatPrice(price) {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);
    },

    escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => {
            const replacements = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return replacements[character];
        });
    },

    getProduct(productId) {
        return VELORA_PRODUCTS.find(
            product => product.id === productId
        );
    },

    getCart() {
        try {
            const storedCart = localStorage.getItem(
                VELORA_CONFIG.cartStorageKey
            );

            const parsedCart = storedCart
                ? JSON.parse(storedCart)
                : [];

            if (!Array.isArray(parsedCart)) {
                return [];
            }

            return parsedCart.filter(item =>
                item &&
                typeof item.productId === "string" &&
                Number.isFinite(Number(item.quantity)) &&
                Number(item.quantity) > 0 &&
                VELORA.getProduct(item.productId)
            ).map(item => ({
                productId: item.productId,
                quantity: Math.max(1, Math.floor(Number(item.quantity))),
                size: item.size || "",
                color: item.color || ""
            }));

        } catch (error) {
            console.error("Unable to read VELORA cart:", error);
            return [];
        }
    },

    saveCart(cart) {
        try {
            localStorage.setItem(
                VELORA_CONFIG.cartStorageKey,
                JSON.stringify(cart)
            );

            VELORA.updateCartCount();
            return true;

        } catch (error) {
            console.error("Unable to save VELORA cart:", error);

            VELORA.showMessage(
                "Your cart could not be saved on this device.",
                "error"
            );

            return false;
        }
    },

    getCartCount() {
        return VELORA.getCart().reduce(
            (total, item) => total + item.quantity,
            0
        );
    },

    getCartSubtotal() {
        return VELORA.getCart().reduce((total, item) => {
            const product = VELORA.getProduct(item.productId);

            return product
                ? total + product.price * item.quantity
                : total;
        }, 0);
    },

    updateCartCount() {
        const count = VELORA.getCartCount();

        document.querySelectorAll(
            "#cartCount, .cart-count, [data-cart-count]"
        ).forEach(element => {
            element.textContent = count;
            element.setAttribute("aria-label", `${count} items in cart`);
        });
    },

    showMessage(message, type = "success") {
        let messageBox = document.querySelector("#veloraMessage");

        if (!messageBox) {
            messageBox = document.createElement("div");
            messageBox.id = "veloraMessage";
            messageBox.className = "velora-message";

            document.body.appendChild(messageBox);
        }

        messageBox.textContent = message;
        messageBox.dataset.type = type;
        messageBox.setAttribute("role", "status");

        messageBox.classList.add("visible");

        window.clearTimeout(messageBox.hideTimer);

        messageBox.hideTimer = window.setTimeout(() => {
            messageBox.classList.remove("visible");
        }, 3500);
    },

    getURLParameter(name) {
        return new URLSearchParams(window.location.search).get(name);
    },

    getProductLink(productId) {
        return `product.html?id=${encodeURIComponent(productId)}`;
    }
};


/* =========================================================
   4. SHOPPING CART
========================================================= */

const VELORA_CART = {
    add(productId, quantity = 1, size = "", color = "") {
        const product = VELORA.getProduct(productId);

        if (!product) {
            VELORA.showMessage("This product is unavailable.", "error");
            return false;
        }

        quantity = Math.max(1, Math.floor(Number(quantity) || 1));

        const cart = VELORA.getCart();

        const existingItem = cart.find(item =>
            item.productId === productId &&
            item.size === size &&
            item.color === color
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                productId,
                quantity,
                size,
                color
            });
        }

        const saved = VELORA.saveCart(cart);

        if (saved) {
            VELORA.showMessage(`${product.name} added to your bag.`);
            VELORA_CART.render();
        }

        return saved;
    },

    remove(productId, size = "", color = "") {
        const cart = VELORA.getCart().filter(item =>
            !(
                item.productId === productId &&
                item.size === size &&
                item.color === color
            )
        );

        VELORA.saveCart(cart);
        VELORA_CART.render();

        VELORA.showMessage("Item removed from your bag.");
    },

    updateQuantity(productId, size, color, quantity) {
        quantity = Math.floor(Number(quantity));

        const cart = VELORA.getCart();

        const item = cart.find(cartItem =>
            cartItem.productId === productId &&
            cartItem.size === size &&
            cartItem.color === color
        );

        if (!item) return;

        if (!Number.isFinite(quantity) || quantity < 1) {
            VELORA_CART.remove(productId, size, color);
            return;
        }

        item.quantity = Math.min(quantity, 99);

        VELORA.saveCart(cart);
        VELORA_CART.render();
    },

    clear() {
        VELORA.saveCart([]);
        VELORA_CART.render();
    },

    render() {
        const cartContainer = document.querySelector("#cartItems");

        if (!cartContainer) return;

        const cart = VELORA.getCart();

        const emptyMessage = document.querySelector("#cartEmpty");
        const cartSummary = document.querySelector("#cartSummary");
        const subtotalElement = document.querySelector("#cartSubtotal");
        const totalElement = document.querySelector("#cartTotal");
        const checkoutButton = document.querySelector("#checkoutButton");

        if (cart.length === 0) {
            cartContainer.innerHTML = "";

            if (emptyMessage) emptyMessage.hidden = false;
            if (cartSummary) cartSummary.hidden = true;
            if (checkoutButton) checkoutButton.disabled = true;

            if (subtotalElement) {
                subtotalElement.textContent = VELORA.formatPrice(0);
            }

            if (totalElement) {
                totalElement.textContent = VELORA.formatPrice(0);
            }

            return;
        }

        if (emptyMessage) emptyMessage.hidden = true;
        if (cartSummary) cartSummary.hidden = false;
        if (checkoutButton) checkoutButton.disabled = false;

        cartContainer.innerHTML = cart.map(item => {
            const product = VELORA.getProduct(item.productId);

            if (!product) return "";

            const productImage = VELORA.escapeHTML(product.image);
            const productName = VELORA.escapeHTML(product.name);
            const productSize = VELORA.escapeHTML(item.size);
            const productColor = VELORA.escapeHTML(item.color);

            const itemTotal = product.price * item.quantity;

            return `
                <article class="cart-item">
                    <a href="${VELORA.getProductLink(product.id)}"
                       class="cart-item-image">
                        <img src="${productImage}"
                             alt="${productName}"
                             loading="lazy">
                    </a>

                    <div class="cart-item-details">
                        <h3>
                            <a href="${VELORA.getProductLink(product.id)}">
                                ${productName}
                            </a>
                        </h3>

                        <p>${VELORA.formatPrice(product.price)}</p>

                        ${item.size ? `<p>Size: ${productSize}</p>` : ""}
                        ${item.color ? `<p>Colour: ${productColor}</p>` : ""}

                        <div class="cart-item-controls">
                            <label>
                                Quantity
                                <input
                                    type="number"
                                    min="1"
                                    max="99"
                                    value="${item.quantity}"
                                    data-cart-quantity
                                    data-product-id="${product.id}"
                                    data-size="${productSize}"
                                    data-color="${productColor}"
                                >
                            </label>

                            <button
                                type="button"
                                class="text-button"
                                data-remove-cart-item
                                data-product-id="${product.id}"
                                data-size="${productSize}"
                                data-color="${productColor}"
                            >
                                Remove
                            </button>
                        </div>
                    </div>

                    <p class="cart-item-total">
                        ${VELORA.formatPrice(itemTotal)}
                    </p>
                </article>
            `;
        }).join("");

        const subtotal = VELORA.getCartSubtotal();

        if (subtotalElement) {
            subtotalElement.textContent = VELORA.formatPrice(subtotal);
        }

        if (totalElement) {
            totalElement.textContent = VELORA.formatPrice(subtotal);
        }

        VELORA.updateCartCount();
    }
};


/* =========================================================
   5. PRODUCT CARD RENDERING
========================================================= */

function veloraProductCard(product) {
    return `
        <article class="product-card">
            <a href="${VELORA.getProductLink(product.id)}"
               class="product-card-image">
                <img
                    src="${VELORA.escapeHTML(product.image)}"
                    alt="${VELORA.escapeHTML(product.name)}"
                    loading="lazy"
                >

                ${product.badge
                    ? `<span class="product-badge">
                        ${VELORA.escapeHTML(product.badge)}
                       </span>`
                    : ""}
            </a>

            <div class="product-card-info">
                <p class="product-category">
                    ${VELORA.escapeHTML(product.category)}
                </p>

                <h3>
                    <a href="${VELORA.getProductLink(product.id)}">
                        ${VELORA.escapeHTML(product.name)}
                    </a>
                </h3>

                <p class="product-price">
                    ${VELORA.formatPrice(product.price)}
                </p>

                <button
                    type="button"
                    class="button button-outline product-add-button"
                    data-add-to-cart
                    data-product-id="${product.id}"
                >
                    Add to Bag
                </button>
            </div>
        </article>
    `;
}


/* =========================================================
   6. SHOP PAGE
========================================================= */

const VELORA_SHOP = {
    currentCategory: "All",
    currentSearch: "",
    currentSort: "featured",

    render() {
        const grid = document.querySelector("#productGrid");

        if (!grid) return;

        let products = [...VELORA_PRODUCTS];

        if (this.currentCategory !== "All") {
            products = products.filter(product =>
                product.category.toLowerCase() ===
                this.currentCategory.toLowerCase()
            );
        }

        if (this.currentSearch.trim()) {
            const search = this.currentSearch.toLowerCase().trim();

            products = products.filter(product => {
                const searchableText = [
                    product.name,
                    product.category,
                    product.description,
                    product.badge
                ].join(" ").toLowerCase();

                return searchableText.includes(search);
            });
        }

        switch (this.currentSort) {
            case "price-low":
                products.sort((a, b) => a.price - b.price);
                break;

            case "price-high":
                products.sort((a, b) => b.price - a.price);
                break;

            case "name":
                products.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );
                break;

            case "featured":
            default:
                products.sort((a, b) =>
                    Number(b.featured) - Number(a.featured)
                );
                break;
        }

        if (products.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <h3>No products found</h3>
                    <p>Try another search or category.</p>
                    <button type="button"
                            class="button button-outline"
                            data-reset-shop>
                        Reset Filters
                    </button>
                </div>
            `;
        } else {
            grid.innerHTML = products.map(veloraProductCard).join("");
        }

        const resultCount = document.querySelector("#productCount");

        if (resultCount) {
            resultCount.textContent =
                `${products.length} ${products.length === 1 ? "product" : "products"}`;
        }

        const categorySelect = document.querySelector("#categoryFilter");

        if (categorySelect) {
            categorySelect.value = this.currentCategory;
        }

        const sortSelect = document.querySelector("#sortProducts");

        if (sortSelect) {
            sortSelect.value = this.currentSort;
        }
    },

    init() {
        if (!document.querySelector("#productGrid")) return;

        const requestedCategory = VELORA.getURLParameter("category");

        const validCategories = [
            "Clothing",
            "Handbags",
            "Footwear",
            "Watches",
            "Accessories",
            "Beauty"
        ];

        if (requestedCategory) {
            const matchingCategory = validCategories.find(category =>
                category.toLowerCase() === requestedCategory.toLowerCase()
            );

            if (matchingCategory) {
                this.currentCategory = matchingCategory;
            }
        }

        const searchInput = document.querySelector("#productSearch");

        if (searchInput) {
            searchInput.addEventListener("input", event => {
                this.currentSearch = event.target.value;
                this.render();
            });
        }

        const categoryFilter = document.querySelector("#categoryFilter");

        if (categoryFilter) {
            categoryFilter.addEventListener("change", event => {
                this.currentCategory = event.target.value || "All";
                this.render();
            });
        }

        const sortSelect = document.querySelector("#sortProducts");

        if (sortSelect) {
            sortSelect.addEventListener("change", event => {
                this.currentSort = event.target.value;
                this.render();
            });
        }

        document.addEventListener("click", event => {
            if (event.target.closest("[data-reset-shop]")) {
                this.currentCategory = "All";
                this.currentSearch = "";
                this.currentSort = "featured";

                if (searchInput) searchInput.value = "";

                this.render();
            }
        });

        this.render();
    }
};


/* =========================================================
   7. PRODUCT DETAILS PAGE
========================================================= */

const VELORA_PRODUCT_PAGE = {
    render() {
        const container = document.querySelector("#productDetail");

        if (!container) return;

        const productId = VELORA.getURLParameter("id");
        const product = VELORA.getProduct(productId);

        if (!product) {
            container.innerHTML = `
                <div class="empty-state">
                    <h2>Product not found</h2>
                    <p>This product may have been moved or is unavailable.</p>
                    <a href="shop.html" class="button button-primary">
                        Return to Shop
                    </a>
                </div>
            `;

            return;
        }

        const sizeOptions = product.sizes.length
            ? product.sizes.map(size => `
                <option value="${VELORA.escapeHTML(size)}">
                    ${VELORA.escapeHTML(size)}
                </option>
            `).join("")
            : "";

        const colorOptions = product.colors.length
            ? product.colors.map(color => `
                <option value="${VELORA.escapeHTML(color)}">
                    ${VELORA.escapeHTML(color)}
                </option>
            `).join("")
            : "";

        container.innerHTML = `
            <div class="product-detail-layout">

                <div class="product-detail-image">
                    <img
                        src="${VELORA.escapeHTML(product.image)}"
                        alt="${VELORA.escapeHTML(product.name)}"
                    >
                </div>

                <div class="product-detail-info">

                    <p class="product-category">
                        ${VELORA.escapeHTML(product.category)}
                    </p>

                    <h1>${VELORA.escapeHTML(product.name)}</h1>

                    <p class="product-detail-price">
                        ${VELORA.formatPrice(product.price)}
                    </p>

                    <p class="product-description">
                        ${VELORA.escapeHTML(product.description)}
                    </p>

                    <ul class="product-specifications">
                        ${product.details.map(detail =>
                            `<li>${VELORA.escapeHTML(detail)}</li>`
                        ).join("")}
                    </ul>

                    <form id="productPurchaseForm">

                        ${product.sizes.length ? `
                            <label for="productSize">Select Size</label>
                            <select id="productSize" name="size" required>
                                <option value="">Choose a size</option>
                                ${sizeOptions}
                            </select>
                        ` : ""}

                        ${product.colors.length ? `
                            <label for="productColor">Select Colour</label>
                            <select id="productColor" name="color" required>
                                <option value="">Choose a colour</option>
                                ${colorOptions}
                            </select>
                        ` : ""}

                        <label for="productQuantity">Quantity</label>

                        <input
                            type="number"
                            id="productQuantity"
                            name="quantity"
                            min="1"
                            max="99"
                            value="1"
                            required
                        >

                        <button
                            type="submit"
                            class="button button-primary"
                        >
                            Add to Bag
                        </button>

                    </form>

                    <p class="product-detail-note">
                        Secure checkout options will be available when
                        payment services are configured.
                    </p>

                </div>
            </div>
        `;

        const purchaseForm = document.querySelector("#productPurchaseForm");

        purchaseForm.addEventListener("submit", event => {
            event.preventDefault();

            const size = document.querySelector("#productSize")?.value || "";
            const color = document.querySelector("#productColor")?.value || "";
            const quantity = Number(
                document.querySelector("#productQuantity")?.value || 1
            );

            if (
                product.sizes.length &&
                !product.sizes.includes(size)
            ) {
                VELORA.showMessage("Please choose a valid size.", "error");
                return;
            }

            if (
                product.colors.length &&
                !product.colors.includes(color)
            ) {
                VELORA.showMessage("Please choose a valid colour.", "error");
                return;
            }

            if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) {
                VELORA.showMessage(
                    "Please enter a quantity between 1 and 99.",
                    "error"
                );

                return;
            }

            VELORA_CART.add(product.id, quantity, size, color);
        });

        this.renderRelated(product);
    },

    renderRelated(currentProduct) {
        const relatedContainer = document.querySelector("#relatedProducts");

        if (!relatedContainer) return;

        const relatedProducts = VELORA_PRODUCTS
            .filter(product =>
                product.id !== currentProduct.id &&
                product.category === currentProduct.category
            )
            .slice(0, 4);

        relatedContainer.innerHTML = relatedProducts.length
            ? relatedProducts.map(veloraProductCard).join("")
            : "";
    }
};


/* =========================================================
   8. MOBILE NAVIGATION
========================================================= */

function initVeloraNavigation() {
    const menuToggle = document.querySelector("#menuToggle");
    const mainNav = document.querySelector("#mainNav");

    if (!menuToggle || !mainNav) return;

    function closeMenu() {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    document.addEventListener("click", event => {
        if (
            mainNav.classList.contains("open") &&
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });
}


/* =========================================================
   9. GENERAL ADD-TO-CART BUTTONS
========================================================= */

function initAddToCartButtons() {
    document.addEventListener("click", event => {
        const button = event.target.closest("[data-add-to-cart]");

        if (!button) return;

        const productId = button.dataset.productId;

        if (!productId) {
            VELORA.showMessage(
                "This button is not linked to a product.",
                "error"
            );

            return;
        }

        VELORA_CART.add(productId, 1);
    });
}


/* =========================================================
   10. CART PAGE EVENTS
========================================================= */

function initCartEvents() {
    const cartContainer = document.querySelector("#cartItems");

    if (!cartContainer) return;

    cartContainer.addEventListener("change", event => {
        const quantityInput = event.target.closest("[data-cart-quantity]");

        if (!quantityInput) return;

        VELORA_CART.updateQuantity(
            quantityInput.dataset.productId,
            quantityInput.dataset.size || "",
            quantityInput.dataset.color || "",
            quantityInput.value
        );
    });

    cartContainer.addEventListener("click", event => {
        const removeButton = event.target.closest("[data-remove-cart-item]");

        if (!removeButton) return;

        VELORA_CART.remove(
            removeButton.dataset.productId,
            removeButton.dataset.size || "",
            removeButton.dataset.color || ""
        );
    });
}


/* =========================================================
   11. CHECKOUT DEMO
========================================================= */

function initDemoCheckout() {
    const checkoutButton = document.querySelector("#checkoutButton");

    if (!checkoutButton) return;

    checkoutButton.addEventListener("click", () => {
        if (VELORA.getCart().length === 0) {
            VELORA.showMessage("Your shopping bag is empty.", "error");
            return;
        }

        const confirmed = window.confirm(
            "This is a demonstration checkout. No payment will be processed " +
            "and no real order will be placed. Continue to view the demo?"
        );

        if (!confirmed) return;

        window.location.href = "checkout.html";
    });
}


/* =========================================================
   12. DEMO CHECKOUT PAGE
========================================================= */

function initCheckoutPage() {
    const checkoutForm = document.querySelector("#checkoutForm");

    if (!checkoutForm) return;

    if (VELORA.getCart().length === 0) {
        const checkoutMessage = document.querySelector("#checkoutMessage");

        if (checkoutMessage) {
            checkoutMessage.textContent =
                "Your bag is empty. Add products before viewing checkout.";
        }

        checkoutForm.hidden = true;
        return;
    }

    const checkoutTotal = document.querySelector("#checkoutTotal");

    if (checkoutTotal) {
        checkoutTotal.textContent =
            VELORA.formatPrice(VELORA.getCartSubtotal());
    }

    checkoutForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

        const checkoutMessage = document.querySelector("#checkoutMessage");

        if (checkoutMessage) {
            checkoutMessage.textContent =
                "This is a demonstration checkout only. No payment was processed, " +
                "no order was submitted, and no customer information was stored.";
        }

        VELORA.showMessage("Demo checkout completed for presentation purposes.");

        // Intentionally do not clear the cart or claim an order was placed.
    });
}


/* =========================================================
   13. NEWSLETTER FORM
========================================================= */

function initNewsletterForm() {
    const form = document.querySelector("#newsletterForm");

    if (!form) return;

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const emailInput = document.querySelector("#newsletterEmail");
        const messageElement = document.querySelector("#newsletterMessage");

        const email = emailInput?.value.trim() || "";

        if (!emailInput || !emailInput.checkValidity() || !email) {
            if (emailInput) emailInput.reportValidity();

            if (messageElement) {
                messageElement.textContent =
                    "Please enter a valid email address.";
            }

            return;
        }

        if (!VELORA_CONFIG.supabaseUrl || !VELORA_CONFIG.supabaseAnonKey) {
            if (messageElement) {
                messageElement.textContent =
                    "Your email is valid. Newsletter subscriptions will be enabled " +
                    "when the Supabase service is connected.";
            }

            VELORA.showMessage(
                "Email validated. Newsletter storage is not connected yet."
            );

            return;
        }

        try {
            const response = await fetch(
                `${VELORA_CONFIG.supabaseUrl}/rest/v1/newsletter_subscribers`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "apikey": VELORA_CONFIG.supabaseAnonKey,
                        "Authorization": `Bearer ${VELORA_CONFIG.supabaseAnonKey}`,
                        "Prefer": "return=minimal"
                    },
                    body: JSON.stringify({
                        email
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Newsletter request failed.");
            }

            if (messageElement) {
                messageElement.textContent =
                    "Thank you. Your subscription has been saved.";
            }

            form.reset();

        } catch (error) {
            console.error("Newsletter error:", error);

            if (messageElement) {
                messageElement.textContent =
                    "We could not save your subscription. Please try again later.";
            }
        }
    });
}


/* =========================================================
   14. CONTACT FORM
========================================================= */

function initContactForm() {
    const form = document.querySelector("#contactForm");

    if (!form) return;

    form.addEventListener("submit", async event => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);

        const contactMessage = {
            name: String(formData.get("name") || "").trim(),
            email: String(formData.get("email") || "").trim(),
            subject: String(formData.get("subject") || "").trim(),
            message: String(formData.get("message") || "").trim()
        };

        const messageElement = document.querySelector("#contactMessage");

        if (
            !contactMessage.name ||
            !contactMessage.email ||
            !contactMessage.message
        ) {
            if (messageElement) {
                messageElement.textContent =
                    "Please complete all required fields.";
            }

            return;
        }

        if (!VELORA_CONFIG.supabaseUrl || !VELORA_CONFIG.supabaseAnonKey) {
            if (messageElement) {
                messageElement.textContent =
                    "Your form is valid, but message delivery is not connected " +
                    "yet. Please configure the Supabase contact service.";
            }

            VELORA.showMessage(
                "Contact form validated. Message delivery is not configured."
            );

            return;
        }

        try {
            const response = await fetch(
                `${VELORA_CONFIG.supabaseUrl}/rest/v1/contact_messages`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "apikey": VELORA_CONFIG.supabaseAnonKey,
                        "Authorization": `Bearer ${VELORA_CONFIG.supabaseAnonKey}`,
                        "Prefer": "return=minimal"
                    },
                    body: JSON.stringify(contactMessage)
                }
            );

            if (!response.ok) {
                throw new Error("Contact message request failed.");
            }

            if (messageElement) {
                messageElement.textContent =
                    "Thank you. Your message has been submitted successfully.";
            }

            form.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            if (messageElement) {
                messageElement.textContent =
                    "We could not submit your message. Please try again later.";
            }
        }
    });
}


/* =========================================================
   15. IMAGE FALLBACK
========================================================= */

function initImageFallback() {
    document.addEventListener("error", event => {
        const image = event.target;

        if (
            image instanceof HTMLImageElement &&
            image.dataset.fallbackApplied !== "true"
        ) {
            image.dataset.fallbackApplied = "true";

            image.src =
                "https://placehold.co/800x1000/F4F0E8/24211D?text=VELORA";
        }
    }, true);
}


/* =========================================================
   16. INITIALIZE WEBSITE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    initVeloraNavigation();
    initAddToCartButtons();
    initCartEvents();
    initDemoCheckout();
    initCheckoutPage();
    initNewsletterForm();
    initContactForm();
    initImageFallback();

    VELORA.updateCartCount();

    VELORA_SHOP.init();
    VELORA_PRODUCT_PAGE.render();
    VELORA_CART.render();

    console.log("VELORA website JavaScript initialized successfully.");
});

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
