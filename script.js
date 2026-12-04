/**
 * MARLOW Menswear — Frontend Application Script
 * Handles catalog filtering, color/pattern selection, WhatsApp inquiry flow,
 * Instagram Reels testimonial viewer, and GSAP ScrollTrigger animations.
 */

/* =========================================================
   CONFIGURATION & MOCK CATALOG DATA
   ========================================================= */
const WHATSAPP_NUMBER = "919820012345"; // Replace with brand's WhatsApp number (no '+')

const PRODUCTS = [
    {
        id: "m-01",
        name: "Giza Cotton Oxford Shirt",
        category: "Shirts",
        fit: "Classic",
        ageNote: "All Ages",
        price: 3490,
        originalPrice: 4290,
        fabric: "100% Long-Staple Giza Cotton",
        description: "Soft-rolled button-down collar with mother-of-pearl buttons. Woven for year-round breathability and a clean drape whether tucked or worn loose.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Chalk White", hex: "#F4F3EF", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80" },
            { name: "Slate Blue", hex: "#6E8296", img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80" },
            { name: "Deep Navy", hex: "#202A3A", img: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: "m-02",
        name: "Pleated Gurkha Wool Trouser",
        category: "Trousers",
        fit: "Classic",
        ageNote: "25–65+",
        price: 5290,
        originalPrice: 6490,
        fabric: "Tropical Merino Wool Blend",
        description: "Single-pleat tailored trouser with side-tab waist adjusters for a refined silhouette without the need for a belt.",
        sizes: ["30", "32", "34", "36", "38"],
        colors: [
            { name: "Warm Taupe", hex: "#9E9080", img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80" },
            { name: "Charcoal", hex: "#35363A", img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80" },
            { name: "Sandstone", hex: "#D6CBB8", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: "m-03",
        name: "Irish Linen Mandarin Shirt",
        category: "Shirts",
        fit: "Relaxed",
        ageNote: "All Ages",
        price: 3890,
        originalPrice: 4790,
        fabric: "100% Washed Irish Linen",
        description: "Pre-washed for immediate softness with a minimal band collar and generous shoulder ease. Ideal for warm climates and mature comfort.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Natural Ecru", hex: "#E5DFD3", img: "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=800&q=80" },
            { name: "Olive Moss", hex: "#5A6351", img: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=800&q=80" },
            { name: "Espresso", hex: "#43342B", img: "https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: "m-04",
        name: "Fine-Gauge Merino Polo",
        category: "Knitwear",
        fit: "COMFORT",
        ageNote: "18–50",
        price: 4490,
        originalPrice: 5490,
        fabric: "100% Extra-Fine Merino Wool",
        description: "Knitted at 14-gauge for a featherlight feel against the skin. Bridges the gap between casual knitwear and smart tailoring.",
        sizes: ["S", "M", "L", "XL"],
        colors: [
            { name: "Oatmeal", hex: "#D5CCB8", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80" },
            { name: "Ink Black", hex: "#1E1E20", img: "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80" },
            { name: "Forest", hex: "#2A3F35", img: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: "m-05",
        name: "Unstructured Linen Overshirt",
        category: "Outerwear",
        fit: "COMFORT",
        ageNote: "18–55",
        price: 5890,
        originalPrice: 7290,
        fabric: "Heavyweight Cotton-Linen Twill",
        description: "Minimal patch pockets and horn buttons give this overshirt the structure of a jacket with the lightness of a shirt.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Stone Khaki", hex: "#B9AF9C", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80" },
            { name: "Midnight Navy", hex: "#1D2636", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: "m-06",
        name: "Straight-Cut Selvedge Chino",
        category: "Trousers",
        fit: "Relaxed",
        ageNote: "All Ages",
        price: 4190,
        originalPrice: 4990,
        fabric: "100% Brushed Cotton Twill",
        description: "Mid-rise, straight-leg chino with a clean finish and subtle stretch-free structure that softens beautifully over years of wear.",
        sizes: ["30", "32", "34", "36", "38", "40"],
        colors: [
            { name: "British Khaki", hex: "#B39B7D", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80" },
            { name: "Olive Drab", hex: "#505745", img: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=800&q=80" },
            { name: "Slate Grey", hex: "#5F6368", img: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: "m-07",
        name: "Cashmere-Blend Crewneck",
        category: "Knitwear",
        fit: "Relaxed",
        ageNote: "30–70+",
        price: 6490,
        originalPrice: 7990,
        fabric: "85% Merino Wool, 15% Cashmere",
        description: "Ribbed cuffs and collar with a generous classic shoulder. Warm without weight, designed to layer effortlessly over any collared shirt.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Heather Grey", hex: "#A3A3A0", img: "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=800&q=80" },
            { name: "Camel", hex: "#B58D63", img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80" },
            { name: "Burgundy", hex: "#59262B", img: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: "m-08",
        name: "Tailored Wool-Silk Blazer",
        category: "Outerwear",
        fit: "Classic",
        ageNote: "25–70+",
        price: 11490,
        originalPrice: 13990,
        fabric: "70% Virgin Wool, 30% Raw Silk",
        description: "Half-lined soft-shoulder blazer with pick-stitched lapels. Effortless enough for denim, refined enough for evening occasions.",
        sizes: ["38", "40", "42", "44", "46"],
        colors: [
            { name: "Dark Navy", hex: "#1B2432", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80" },
            { name: "Warm Brown", hex: "#5C4738", img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80" }
        ]
    }
];

const REELS = [
    {
        id: "r-1",
        views: "14.2K views",
        productId: "m-01",
        video: "assets/MWreel1.mp4",
        poster: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "r-2",
        views: "21.8K views",
        productId: "m-03",
        video: "assets/MWreel2.mp4",
        poster: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "r-3",
        views: "18.5K views",
        productId: "m-02",
        video: "assets/MWreel3.mp4",
        poster: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80"
    }
];

/* =========================================================
   APPLICATION STATE
   ========================================================= */
let activeCategory = "All";
let activeFit = "All";
let inquiryBag = [];

let currentModalProduct = null;
let selectedColorIdx = 0;
let selectedSize = "";
const cardSelectedColor = {};

let currentReelIdx = 0;
let reelTimeline = null;
let isReelPaused = false;
let toastTimer = null;

/* =========================================================
   UTILITIES
   ========================================================= */
const formatPrice = (num) => "₹" + num.toLocaleString("en-IN");

function getDiscountInfo(price, originalPrice) {
    if (!originalPrice || originalPrice <= price) return null;
    const savings = originalPrice - price;
    const percent = Math.round((savings / originalPrice) * 100);
    return { savings, percent };
}

function showToast(message) {
    const toast = document.getElementById("toast");
    const msgEl = document.getElementById("toast-msg");
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function openDirectWhatsApp() {
    const text = encodeURIComponent(
        "Hello Select exclusive MW, I am browsing your online menswear portfolio and would love assistance with sizing, colors, or placing an order."
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
}

/* =========================================================
   PRODUCT CATALOG RENDERING & FILTERING
   ========================================================= */
function renderProducts() {
    const grid = document.getElementById("product-grid");
    const countEl = document.getElementById("product-count");

    const filtered = PRODUCTS.filter((p) => {
        const matchCat = activeCategory === "All" || p.category === activeCategory;
        const matchFit = activeFit === "All" || p.fit === activeFit;
        return matchCat && matchFit;
    });

    countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "garment" : "garments"}`;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-catalog">
                <p class="empty-catalog-title">No garments match this filter.</p>
                <button type="button" onclick="resetFilters()" class="text-link">Reset Filters</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map((product) => {
        const activeColorIdx = cardSelectedColor[product.id] ?? 0;
        const defaultColor = product.colors[activeColorIdx] || product.colors[0];
        const discount = getDiscountInfo(product.price, product.originalPrice);
        return `
            <article class="product-card" data-id="${product.id}">
                <div class="product-image-wrap" onclick="openProductModal('${product.id}', cardSelectedColor['${product.id}'] ?? 0)">
                    <img
                        id="card-img-${product.id}"
                        src="${defaultColor.img}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/600x800/E8E5DE/18181B?text=${encodeURIComponent(product.name)}'"
                        class="editorial-img"
                    />
                    <span class="fit-tag">${product.fit}</span>
                    ${discount ? `<span class="discount-tag">${discount.percent}% OFF</span>` : ""}
                </div>

                <div class="product-info">
                    <div>
                        <div class="product-title-row">
                            <h3 onclick="openProductModal('${product.id}', cardSelectedColor['${product.id}'] ?? 0)" class="product-name">
                                ${product.name}
                            </h3>
                            <div class="product-price-wrap">
                                <span class="product-price">${formatPrice(product.price)}</span>
                                ${discount ? `<span class="product-price-old">${formatPrice(product.originalPrice)}</span>` : ""}
                            </div>
                        </div>
                        <p class="product-fabric">${product.fabric}</p>
                    </div>

                    <div class="product-meta-row">
                        <div class="swatch-row">
                            ${product.colors.map((c, idx) => `
                                <button
                                    type="button"
                                    title="${c.name}"
                                    aria-label="Preview ${c.name}"
                                    onclick="switchCardColor('${product.id}', ${idx}, this)"
                                    class="swatch-btn swatch-btn-${product.id} ${idx === activeColorIdx ? "active" : ""}"
                                    style="background-color: ${c.hex};"
                                ></button>
                            `).join("")}
                        </div>
                        <span id="card-color-name-${product.id}" class="active-color-name">${defaultColor.name}</span>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    // Smooth GSAP stagger for newly rendered cards
    if (typeof gsap !== "undefined") {
        gsap.fromTo(
            ".product-card",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: "power2.out", overwrite: "auto" }
        );
    }
}

function switchCardColor(productId, colorIdx, btnEl) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    cardSelectedColor[productId] = colorIdx;

    const imgEl = document.getElementById(`card-img-${productId}`);
    if (imgEl) {
        imgEl.src = product.colors[colorIdx].img;
    }

    const colorNameEl = document.getElementById(`card-color-name-${productId}`);
    if (colorNameEl) {
        colorNameEl.textContent = product.colors[colorIdx].name;
    }

    document.querySelectorAll(`.swatch-btn-${productId}`).forEach((btn) => {
        btn.classList.remove("active");
    });
    btnEl.classList.add("active");
}

function setCategory(category) {
    activeCategory = category;
    document.querySelectorAll(".cat-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });
    renderProducts();
}

function filterByFit(fit) {
    activeFit = fit;
    document.querySelectorAll(".fit-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.fit === fit);
    });
    renderProducts();
    const collectionEl = document.getElementById("collection");
    if (collectionEl) {
        collectionEl.scrollIntoView({ behavior: "smooth" });
    }
}

function resetFilters() {
    activeCategory = "All";
    activeFit = "All";
    document.querySelectorAll(".cat-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === "All");
    });
    document.querySelectorAll(".fit-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.fit === "All");
    });
    renderProducts();
}

/* =========================================================
   PRODUCT DETAIL MODAL
   ========================================================= */
function openProductModal(productId, initialColorIdx = 0) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    currentModalProduct = product;
    selectedColorIdx = initialColorIdx;
    selectedSize = product.sizes[Math.min(1, product.sizes.length - 1)];

    document.getElementById("modal-title").textContent = product.name;
    document.getElementById("modal-price").textContent = formatPrice(product.price);

    const discount = getDiscountInfo(product.price, product.originalPrice);
    const origEl = document.getElementById("modal-original-price");
    const badgeEl = document.getElementById("modal-discount-badge");
    if (discount) {
        origEl.textContent = formatPrice(product.originalPrice);
        origEl.style.display = "inline";
        badgeEl.textContent = `Save ${formatPrice(discount.savings)} (${discount.percent}% OFF)`;
        badgeEl.style.display = "inline-block";
    } else {
        origEl.style.display = "none";
        badgeEl.style.display = "none";
    }

    document.getElementById("modal-desc").textContent = product.description;

    updateModalSelections();

    const modal = document.getElementById("product-modal");
    const content = document.getElementById("product-modal-content");
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";

    if (typeof gsap !== "undefined") {
        gsap.fromTo(
            content,
            { opacity: 0, y: 24, scale: 0.98 },
            { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" }
        );
    }
}

function updateModalSelections() {
    const p = currentModalProduct;
    const activeColor = p.colors[selectedColorIdx];

    const img = document.getElementById("modal-img");
    img.src = activeColor.img;
    img.alt = `${p.name} in ${activeColor.name}`;
    document.getElementById("modal-color-name").textContent = activeColor.name;
    document.getElementById("modal-active-summary").textContent = `${activeColor.name} / Size ${selectedSize}`;

    // Color chips
    document.getElementById("modal-colors").innerHTML = p.colors.map((c, idx) => `
        <button
            type="button"
            onclick="selectModalColor(${idx})"
            class="option-chip ${idx === selectedColorIdx ? "active" : ""}"
        >
            <span class="chip-color-dot" style="background-color: ${c.hex};"></span>
            <span>${c.name}</span>
        </button>
    `).join("");

    // Size buttons
    document.getElementById("modal-sizes").innerHTML = p.sizes.map((sz) => `
        <button
            type="button"
            onclick="selectModalSize('${sz}')"
            class="size-btn ${sz === selectedSize ? "active" : ""}"
        >
            ${sz}
        </button>
    `).join("");
}

function selectModalColor(idx) {
    selectedColorIdx = idx;
    updateModalSelections();
}

function selectModalSize(sz) {
    selectedSize = sz;
    updateModalSelections();
}

function closeProductModal() {
    document.getElementById("product-modal").classList.remove("is-open");
    document.body.style.overflow = "";
}

/* =========================================================
   WHATSAPP INQUIRY DRAWER
   ========================================================= */
function renderBag() {
    const countEl = document.getElementById("bag-count");
    const itemsEl = document.getElementById("bag-items");
    const totalEl = document.getElementById("bag-total");
    const sendBtn = document.getElementById("send-bag-whatsapp");

    countEl.textContent = inquiryBag.length;
    const total = inquiryBag.reduce((acc, item) => acc + item.price, 0);
    totalEl.textContent = formatPrice(total);
    sendBtn.disabled = inquiryBag.length === 0;

    if (inquiryBag.length === 0) {
        itemsEl.innerHTML = `
            <div class="bag-empty">
                <p class="bag-empty-title">Your inquiry list is empty</p>
                <p class="bag-empty-copy">
                    Select colors, patterns, and sizes from the collection to send a combined order inquiry on WhatsApp.
                </p>
            </div>
        `;
        return;
    }

    itemsEl.innerHTML = inquiryBag.map((item) => `
        <div class="bag-item">
            <img src="${item.img}" alt="${item.name}" class="bag-item-img" />
            <div class="bag-item-body">
                <div class="bag-item-top">
                    <h4 class="bag-item-name">${item.name}</h4>
                    <button type="button" onclick="removeBagItem(${item.uid})" aria-label="Remove item" class="bag-remove-btn">&times;</button>
                </div>
                <p class="bag-item-meta">${item.color} &middot; ${item.fit} Fit</p>
                <div class="bag-item-bottom">
                    <span class="bag-item-size">Size ${item.size}</span>
                    <span class="bag-item-price">${formatPrice(item.price)}</span>
                </div>
            </div>
        </div>
    `).join("");
}

function removeBagItem(uid) {
    inquiryBag = inquiryBag.filter((item) => item.uid !== uid);
    renderBag();
}

function openBagDrawer() {
    document.getElementById("bag-overlay").classList.add("is-open");
    document.body.style.overflow = "hidden";
}

function closeBagDrawer() {
    document.getElementById("bag-overlay").classList.remove("is-open");
    document.body.style.overflow = "";
}

/* =========================================================
   INSTAGRAM REELS STACKED DECK & INLINE PLAYER
   ========================================================= */
let activeDeckIdx = 0;
let playingReelIdx = -1;
let isReelMuted = true;

function renderReels() {
    const track = document.getElementById("reels-track");
    const indicatorsEl = document.getElementById("reels-indicators");

    track.innerHTML = REELS.map((reel, idx) => {
        const taggedProduct = PRODUCTS.find((p) => p.id === reel.productId);
        return `
            <div id="reel-card-${idx}" onclick="handleReelCardClick(${idx})" class="reel-card" data-depth="${idx}">
                <video
                    id="reel-video-${idx}"
                    class="reel-video"
                    src="${reel.video}"
                    poster="${reel.poster}"
                    preload="${idx === 0 ? "metadata" : "none"}"
                    playsinline
                    muted
                ></video>
                <div class="reel-card-gradient"></div>

                <!-- Inline Top Progress & Controls (Visible when playing) -->
                <div class="reel-inline-top">
                    <div class="reel-progress-track">
                        <div id="reel-progress-${idx}" class="reel-progress-bar"></div>
                    </div>
                    <div class="reel-inline-controls">
                        <button type="button" onclick="event.stopPropagation(); toggleInlineReelMute()" class="reel-circle-btn" aria-label="Mute or unmute reel">
                            <svg id="reel-mute-icon-${idx}" class="icon-xs" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6m0-6l6 6"/>
                            </svg>
                        </button>
                        <button type="button" onclick="event.stopPropagation(); toggleInlineReelPause()" class="reel-circle-btn" aria-label="Pause or play reel">
                            <svg id="reel-pause-icon-${idx}" class="icon-xs" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6 5h4v14H6zm8 0h4v14h-4z"/>
                            </svg>
                        </button>
                        <button type="button" onclick="event.stopPropagation(); stopInlineReel()" class="reel-circle-btn" aria-label="Stop reel">
                            <svg class="icon-xs" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Center Play Icon (Hidden when playing) -->
                <div class="reel-play-center">
                    <div class="reel-play-circle">
                        <svg class="icon-sm" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </div>
                </div>

                <!-- Bottom Tagged Garment Bar -->
                <div class="reel-overlay-bottom">
                    <div class="reel-card-info">
                        <span class="reel-card-product">${taggedProduct ? taggedProduct.name : "Featured Piece"}</span>
                        <span class="reel-card-views">${reel.views}</span>
                    </div>
                    ${taggedProduct ? `
                        <button type="button" onclick="event.stopPropagation(); stopInlineReel(); openProductModal('${taggedProduct.id}', 0)" class="reel-inspect-btn">
                            Inspect
                        </button>
                    ` : ""}
                </div>
            </div>
        `;
    }).join("");

    // Bind video progress & auto-advance listeners
    REELS.forEach((_, idx) => {
        const video = document.getElementById(`reel-video-${idx}`);
        const bar = document.getElementById(`reel-progress-${idx}`);
        if (!video) return;

        video.addEventListener("timeupdate", () => {
            if (playingReelIdx !== idx || !video.duration || !bar) return;
            const pct = (video.currentTime / video.duration) * 100;
            bar.style.width = `${pct}%`;
        });

        video.addEventListener("ended", () => {
            if (playingReelIdx === idx) {
                stepInlineReel(1);
            }
        });
    });

    if (indicatorsEl) {
        indicatorsEl.innerHTML = REELS.map((_, idx) => `
            <button
                type="button"
                onclick="goToReel(${idx}, playingReelIdx >= 0)"
                class="reel-dot-bar ${idx === 0 ? "is-active" : ""}"
                role="tab"
                aria-selected="${idx === 0}"
                aria-label="Reel ${idx + 1}"
            ></button>
        `).join("");
    }

    updateReelDeck();
}

function updateReelDeck() {
    const total = REELS.length;
    REELS.forEach((_, idx) => {
        const card = document.getElementById(`reel-card-${idx}`);
        if (!card) return;
        const offset = (idx - activeDeckIdx + total) % total;
        card.setAttribute("data-depth", String(Math.min(offset, 3)));
    });

    const counterEl = document.getElementById("reel-counter");
    if (counterEl) {
        const num = String(activeDeckIdx + 1).padStart(2, "0");
        const max = String(total).padStart(2, "0");
        counterEl.textContent = `${num} / ${max}`;
    }

    document.querySelectorAll(".reel-dot-bar").forEach((bar, idx) => {
        const isCurrent = idx === activeDeckIdx;
        bar.classList.toggle("is-active", isCurrent);
        bar.setAttribute("aria-selected", String(isCurrent));
    });
}

function handleReelCardClick(idx) {
    if (idx !== activeDeckIdx) {
        goToReel(idx, true);
        return;
    }
    playReelInline(idx);
}

function goToReel(idx, shouldPlay = false) {
    const total = REELS.length;
    activeDeckIdx = (idx + total) % total;
    const wasPlaying = playingReelIdx >= 0;

    if (wasPlaying || shouldPlay) {
        playReelInline(activeDeckIdx);
    } else {
        updateReelDeck();
    }
}

function playReelInline(idx) {
    activeDeckIdx = idx;
    stopInlineReel(false);

    playingReelIdx = idx;
    currentReelIdx = idx;
    isReelPaused = false;

    updateReelDeck();

    const stage = document.querySelector(".reels-stage");
    if (stage) stage.classList.add("is-active");

    const card = document.getElementById(`reel-card-${idx}`);
    const video = document.getElementById(`reel-video-${idx}`);
    if (!card || !video) return;

    card.classList.add("is-playing");
    updateInlinePauseIcon(idx, false);
    updateInlineMuteIcon(idx, isReelMuted);

    // Lazy-upgrade current & next video preload for instant playback
    video.preload = "auto";
    video.muted = isReelMuted;
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
            video.muted = true;
            isReelMuted = true;
            updateInlineMuteIcon(idx, true);
            video.play().catch(() => {});
        });
    }

    const nextIdx = (idx + 1) % REELS.length;
    const nextVideo = document.getElementById(`reel-video-${nextIdx}`);
    if (nextVideo && nextVideo.preload === "none") {
        nextVideo.preload = "metadata";
    }
}

function stepInlineReel(delta) {
    const nextIdx = (activeDeckIdx + delta + REELS.length) % REELS.length;
    goToReel(nextIdx, playingReelIdx >= 0);
}

function toggleInlineReelPause() {
    if (playingReelIdx < 0) return;
    const video = document.getElementById(`reel-video-${playingReelIdx}`);
    if (!video) return;

    if (video.paused) {
        video.play().catch(() => {});
        isReelPaused = false;
    } else {
        video.pause();
        isReelPaused = true;
    }
    updateInlinePauseIcon(playingReelIdx, isReelPaused);
}

function toggleInlineReelMute() {
    isReelMuted = !isReelMuted;
    if (playingReelIdx >= 0) {
        const video = document.getElementById(`reel-video-${playingReelIdx}`);
        if (video) video.muted = isReelMuted;
        updateInlineMuteIcon(playingReelIdx, isReelMuted);
    }
}

function updateInlinePauseIcon(idx, paused) {
    const icon = document.getElementById(`reel-pause-icon-${idx}`);
    if (!icon) return;
    icon.innerHTML = paused
        ? '<path d="M8 5v14l11-7z"/>'
        : '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';
}

function updateInlineMuteIcon(idx, muted) {
    const icon = document.getElementById(`reel-mute-icon-${idx}`);
    if (!icon) return;
    icon.innerHTML = muted
        ? '<path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6m0-6l6 6"/>'
        : '<path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"/>';
}

function stopInlineReel(clearStage = true) {
    REELS.forEach((_, idx) => {
        const video = document.getElementById(`reel-video-${idx}`);
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    });
    document.querySelectorAll(".reel-card.is-playing").forEach((el) => {
        el.classList.remove("is-playing");
    });
    document.querySelectorAll(".reel-progress-bar").forEach((bar) => {
        bar.style.width = "0%";
    });
    if (clearStage) {
        const stage = document.querySelector(".reels-stage");
        if (stage) stage.classList.remove("is-active");
    }
    playingReelIdx = -1;
    isReelPaused = false;
}

/* =========================================================
   GSAP ANIMATIONS & SMART AUTO-HIDING FIXED HEADER
   ========================================================= */
function initGSAP() {
    try {
        if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        // 1. Fixed Top Header: Hide upward on scroll down, reappear from top on scroll up
        const header = document.getElementById("site-header");
        let isHeaderHidden = false;

        ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => {
                const scrollY = self.scroll();

                if (scrollY > 30) {
                    header.classList.add("header-scrolled");
                } else {
                    header.classList.remove("header-scrolled");
                }

                // Keep header visible near the top of the page
                if (scrollY <= 90) {
                    if (isHeaderHidden) {
                        gsap.to(header, { yPercent: 0, duration: 0.35, ease: "power3.out", overwrite: "auto" });
                        isHeaderHidden = false;
                    }
                    return;
                }

                // Scrolling down -> hide upward; Scrolling up -> glide back down
                if (self.direction === 1 && !isHeaderHidden) {
                    gsap.to(header, { yPercent: -100, duration: 0.38, ease: "power3.out", overwrite: "auto" });
                    isHeaderHidden = true;
                } else if (self.direction === -1 && isHeaderHidden) {
                    gsap.to(header, { yPercent: 0, duration: 0.38, ease: "power3.out", overwrite: "auto" });
                    isHeaderHidden = false;
                }
            }
        });

        // 2. Hero Entrance Stagger
        gsap.from(".hero-reveal", {
            y: 26,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform"
        });

        gsap.from(".hero-image-wrap", {
            opacity: 0,
            scale: 1.03,
            duration: 1.05,
            ease: "power2.out",
            clearProps: "transform"
        });

        // 3. Scroll-triggered Section Reveals
        gsap.utils.toArray(".reveal-up").forEach((el) => {
            gsap.from(el, {
                y: 28,
                opacity: 0,
                duration: 0.75,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 86%",
                    once: true
                }
            });
        });
    } catch (err) {
        console.error("GSAP initialization error:", err);
    }
}

/* =========================================================
   HERO FULL-BLEED SLIDER & DYNAMIC BAR INDICATOR
   ========================================================= */
function initHeroSlider() {
    const slides = document.querySelectorAll(".hero-bg-slide");
    const bars = document.querySelectorAll(".hero-bar");
    if (!slides.length || !bars.length) return;

    let activeIndex = 0;
    let timer = null;
    const SLIDE_DURATION = 5500;

    function goToSlide(index) {
        activeIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, idx) => {
            slide.classList.toggle("is-active", idx === activeIndex);
        });

        bars.forEach((bar, idx) => {
            bar.classList.remove("is-active");
            bar.setAttribute("aria-selected", String(idx === activeIndex));
            // Trigger reflow so CSS progress bar animation restarts cleanly
            void bar.offsetWidth;
            if (idx === activeIndex) {
                bar.classList.add("is-active");
            }
        });
    }

    function startAutoPlay() {
        clearInterval(timer);
        timer = setInterval(() => {
            goToSlide(activeIndex + 1);
        }, SLIDE_DURATION);
    }

    bars.forEach((bar) => {
        bar.addEventListener("click", () => {
            const idx = Number(bar.dataset.slide);
            if (!Number.isNaN(idx)) {
                goToSlide(idx);
                startAutoPlay();
            }
        });
    });

    startAutoPlay();
}

/* =========================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year-now");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Initial UI Render
    renderProducts();
    renderReels();
    renderBag();
    initHeroSlider();
    initGSAP();

    // Category Filters
    document.querySelectorAll(".cat-btn").forEach((btn) => {
        btn.addEventListener("click", () => setCategory(btn.dataset.category));
    });

    // Fit Filters
    document.querySelectorAll(".fit-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            activeFit = btn.dataset.fit;
            document.querySelectorAll(".fit-btn").forEach((b) => {
                b.classList.toggle("active", b.dataset.fit === activeFit);
            });
            renderProducts();
        });
    });

    // Mobile Navigation Drawer
    const mobileOverlay = document.getElementById("mobile-nav-overlay");
    const openMobileNav = () => {
        mobileOverlay.classList.add("is-open");
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
    };
    const closeMobileNav = () => {
        mobileOverlay.classList.remove("is-open");
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
    };

    document.getElementById("mobile-menu-btn").addEventListener("click", openMobileNav);
    document.getElementById("close-mobile-nav").addEventListener("click", closeMobileNav);
    mobileOverlay.addEventListener("click", (e) => {
        if (e.target === mobileOverlay) closeMobileNav();
    });
    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", closeMobileNav);
    });

    // Product Modal Actions
    document.getElementById("close-product-modal").addEventListener("click", closeProductModal);
    document.getElementById("product-modal").addEventListener("click", (e) => {
        if (e.target.id === "product-modal") closeProductModal();
    });

    document.getElementById("modal-whatsapp-btn").addEventListener("click", () => {
        if (!currentModalProduct) return;
        const colorName = currentModalProduct.colors[selectedColorIdx].name;
        const message =
            `Hello Select exclusive MW,\n\nI would like to inquire about / order:\n` +
            `• Garment: ${currentModalProduct.name}\n` +
            `• Color: ${colorName}\n` +
            `• Size: ${selectedSize} (${currentModalProduct.fit} Fit)\n` +
            `• Price: ${formatPrice(currentModalProduct.price)}\n\n` +
            `Please let me know availability and delivery details.`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });

    document.getElementById("modal-add-bag-btn").addEventListener("click", () => {
        if (!currentModalProduct) return;
        const item = {
            uid: Date.now() + Math.random(),
            productId: currentModalProduct.id,
            name: currentModalProduct.name,
            color: currentModalProduct.colors[selectedColorIdx].name,
            size: selectedSize,
            fit: currentModalProduct.fit,
            price: currentModalProduct.price,
            img: currentModalProduct.colors[selectedColorIdx].img
        };
        inquiryBag.push(item);
        renderBag();
        closeProductModal();
        showToast(`Added "${item.name}" to your WhatsApp Inquiry List`);
    });

    // Inquiry Bag Drawer
    document.getElementById("open-bag-btn").addEventListener("click", openBagDrawer);
    document.getElementById("close-bag-btn").addEventListener("click", closeBagDrawer);
    document.getElementById("bag-overlay").addEventListener("click", (e) => {
        if (e.target.id === "bag-overlay") closeBagDrawer();
    });

    document.getElementById("send-bag-whatsapp").addEventListener("click", () => {
        if (inquiryBag.length === 0) return;
        const note = document.getElementById("inquiry-note").value.trim();
        const lines = inquiryBag.map((item, i) =>
            `${i + 1}. ${item.name} — Color: ${item.color}, Size: ${item.size} (${formatPrice(item.price)})`
        ).join("\n");
        const total = inquiryBag.reduce((acc, i) => acc + i.price, 0);
        let msg = `Hello Select exclusive MW,\n\nI would like to inquire about the following garments:\n\n${lines}\n\nEstimated Total: ${formatPrice(total)}`;
        if (note) msg += `\nNote: ${note}`;
        msg += `\n\nPlease confirm availability.`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });

    // Reels Stacked Deck Navigation
    const reelPrevBtn = document.getElementById("reel-prev-btn");
    const reelNextBtn = document.getElementById("reel-next-btn");
    if (reelPrevBtn) {
        reelPrevBtn.addEventListener("click", () => stepInlineReel(-1));
    }
    if (reelNextBtn) {
        reelNextBtn.addEventListener("click", () => stepInlineReel(1));
    }

    // Escape key closes any open modal, drawer, or playing reel
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeProductModal();
            stopInlineReel();
            closeBagDrawer();
            closeMobileNav();
        }
    });
});