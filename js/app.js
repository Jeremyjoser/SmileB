
const SMILE_API = window.SMILE_API_URL || (
    ["localhost", "127.0.0.1"].includes(window.location.hostname) &&
    window.location.port === "5500"
        ? "http://localhost:3000/api"
        : "/api"
);
const whatsappNumber = "51929557985";

const imageBank = {
    carne: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    pollo: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800",
    chorizo: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=800",
    salchipapa: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800",
    bebidas: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800",
    salsas: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=800",
    guarniciones: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800"
};

const categories = [
    { id: "Carne", label: "Hamburguesas de carne", title: "Hamburguesas de carne" },
    { id: "Pollo", label: "Hamburguesas de pollo", title: "Hamburguesas de pollo" },
    { id: "Chorizo", label: "Hamburguesas de chorizo", title: "Hamburguesas de chorizo" },
    { id: "Estandar", label: "Salchipapas estándar", title: "Salchipapas estándar" },
    { id: "Exclusivas", label: "Salchipapas exclusivas", title: "Salchipapas exclusivas" },
    { id: "Bebidas", label: "Bebidas", title: "Bebidas" },
    { id: "Salsas", label: "Salsas", title: "Salsas" },
    { id: "Guarniciones", label: "Guarniciones", title: "Guarniciones" },
    { id: "Adicionales", label: "Adicionales", title: "Adicionales para hamburguesas" }
];

const burgerExtras = [
    { name: "Huevo (1 uni)", price: 2 },
    { name: "Jamón (1 uni)", price: 2 },
    { name: "Queso edam (1 uni)", price: 2 },
    { name: "Queso cheddar (1 uni)", price: 3 },
    { name: "Plátano frito (0.5 uni)", price: 3 },
    { name: "Champiñones (3 uni)", price: 4 },
    { name: "Tocino ahumado (2 uni)", price: 5 },
    { name: "Piña en almíbar (2 rodajas)", price: 5 }
];

const extremeOptions = [
    { name: "Carne premium regular (100 g)", price: 6, types: ["Carne"] },
    { name: "Carne premium mediana (150 g)", price: 9, types: ["Carne"] },
    { name: "Carne premium grande (200 g)", price: 11, types: ["Carne"] },
    { name: "Pollo deshilachado (70 g)", price: 6, types: ["Pollo"] },
    { name: "Filete de pollo (100 g)", price: 7, types: ["Pollo"] },
    { name: "Chorizo de finas hierbas (100 g)", price: 8, types: ["Chorizo"] },
    { name: "Hot dog frankfurter (1 uni)", price: 6, types: ["Carne", "Pollo", "Chorizo"] },
    { name: "Cecina ahumada (100 g)", price: 12, types: ["Carne", "Pollo", "Chorizo"] }
];

const products = [];

function addProduct(id, name, category, description, image, variants = [], price = 0, tag = "") {
    products.push({ id, name, category, description, image, variants, price, tag });
}

function variants(items) {
    return items.map(item => ({ name: item[0], price: item[1] }));
}

const beefStandard = [
    ["Clásica", "Pan de papa, carne premium a la parrilla, lechuga, tomate y salsa Smile B.", [15, 18, 20]],
    ["Americana", "Pan de papa, carne premium a la parrilla, queso edam, jamón, lechuga, tomate y salsa Smile B.", [17, 20, 22]],
    ["Royal", "Pan de papa, carne premium a la parrilla, jamón, queso edam, huevo, lechuga, tomate y salsa Smile B.", [18, 21, 23]],
    ["Cubana", "Pan de papa, carne premium a la parrilla, huevo, plátano frito, lechuga, tomate y salsa Smile B.", [18, 21, 23]],
    ["Francesa", "Pan de papa, carne premium a la parrilla, queso edam, champiñones (3 uni), lechuga, tomate y salsa Smile B.", [19, 22, 24]],
    ["Hawaiana", "Pan de papa, carne premium a la parrilla, queso edam, jamón, doble piña en almíbar, lechuga, tomate y salsa Smile B.", [21, 24, 26]],
    ["Argentina", "Pan de papa, carne premium a la parrilla, huevo, chorizo de finas hierbas a la parrilla, lechuga, tomate y salsa Smile B.", [23, 26, 28]]
];

beefStandard.forEach((item, index) => {
    addProduct(
        "beef-standard-" + index,
        item[0],
        "Carne",
        item[1],
        imageBank.carne,
        variants([
            ["100 g", item[2][0]],
            ["150 g", item[2][1]],
            ["2 × 100 g", item[2][2]]
        ]),
        0,
        "Edición estándar"
    );
});

const beefExclusive = [
    ["Cheese", "Pan de papa, carne premium a la parrilla, doble queso cheddar, lechuga, tomate y salsa Smile B.", [19, 22, 24]],
    ["Full Cheese", "Pan de papa, carne premium a la parrilla, doble queso cheddar, doble queso edam, lechuga, tomate y salsa Smile B.", [21, 24, 26]],
    ["Cheese Bacon", "Pan de papa, carne premium a la parrilla, queso edam, doble tocino ahumado, salsa BBQ, huevo, lechuga, tomate y salsa Smile B.", [22, 25, 27]],
    ["American Cheese Bacon", "Pan de papa, carne premium a la parrilla, queso cheddar, doble tocino ahumado, salsa BBQ, lechuga, tomate y salsa Smile B.", [22, 25, 27]],
    ["Triple Bacon", "Pan de papa, carne premium a la parrilla, doble queso edam, triple tocino ahumado, salsa BBQ, lechuga, tomate y salsa Smile B.", [24, 27, 29]],
    ["Full Cheese Bacon", "Pan de papa, carne premium a la parrilla, doble queso cheddar, doble queso edam, doble tocino ahumado, salsa BBQ, lechuga, tomate y salsa Smile B.", [26, 29, 31]],
    ["Supreme", "Pan de papa, carne premium a la parrilla, queso edam, doble tocino ahumado, salsa BBQ, chorizo de finas hierbas a la parrilla, lechuga, tomate y salsa Smile B.", [28, 31, 33]],
    ["Smile B", "Pan de papa, carne premium a la parrilla, doble tocino ahumado, salsa BBQ, hot dog frankfurter (0.5 uni), jamón, queso edam, huevo, chorizo de finas hierbas a la parrilla, lechuga, tomate y salsa Smile B.", [33, 36, 38]]
];

beefExclusive.forEach((item, index) => {
    addProduct(
        "beef-exclusive-" + index,
        item[0],
        "Carne",
        item[1],
        imageBank.carne,
        variants([
            ["100 g", item[2][0]],
            ["150 g", item[2][1]],
            ["2 × 100 g", item[2][2]]
        ]),
        0,
        "Edición exclusiva"
    );
});

const chickenShredded = [
    ["Deshilachado", "Pan de papa, pollo deshilachado, lechuga, tomate, papas al hilo y salsa Smile B.", [15, 20]],
    ["Deshilachado Royal", "Pan de papa, pollo deshilachado, jamón, queso edam, huevo, lechuga, tomate, papas al hilo y salsa Smile B.", [18, 23]],
    ["Deshilachado Hawaiano", "Pan de papa, pollo deshilachado, queso edam, jamón, doble piña en almíbar, lechuga, tomate, papas al hilo y salsa Smile B.", [21, 26]],
    ["Deshilachado Cheese Bacon", "Pan de papa, pollo deshilachado, doble tocino ahumado, salsa BBQ, queso edam, huevo, lechuga, tomate, papas al hilo y salsa Smile B.", [22, 27]],
    ["Deshilachado American Cheese Bacon", "Pan de papa, pollo deshilachado, queso cheddar, doble tocino ahumado, salsa BBQ, lechuga, tomate, papas al hilo y salsa Smile B.", [22, 27]]
];

chickenShredded.forEach((item, index) => {
    addProduct(
        "chicken-shredded-" + index,
        item[0],
        "Pollo",
        item[1],
        imageBank.pollo,
        variants([
            ["70 g", item[2][0]],
            ["140 g", item[2][1]]
        ]),
        0,
        "Pollo deshilachado"
    );
});

const chickenFillet = [
    ["Filete", "Pan de papa, filete de pollo a la parrilla, lechuga, tomate, papas al hilo y salsa Smile B.", [16, 22]],
    ["Filete Royal", "Pan de papa, filete de pollo a la parrilla, jamón, queso edam, huevo, lechuga, tomate, papas al hilo y salsa Smile B.", [19, 25]],
    ["Filete Hawaiano", "Pan de papa, filete de pollo a la parrilla, queso edam, jamón, doble piña en almíbar, lechuga, tomate, papas al hilo y salsa Smile B.", [22, 28]],
    ["Filete Cheese Bacon", "Pan de papa, filete de pollo a la parrilla, doble tocino ahumado, salsa BBQ, queso edam, huevo, lechuga, tomate, papas al hilo y salsa Smile B.", [23, 29]],
    ["Filete American Cheese Bacon", "Pan de papa, filete de pollo a la parrilla, queso cheddar, doble tocino ahumado, salsa BBQ, lechuga, tomate, papas al hilo y salsa Smile B.", [23, 29]]
];

chickenFillet.forEach((item, index) => {
    addProduct(
        "chicken-fillet-" + index,
        item[0],
        "Pollo",
        item[1],
        imageBank.pollo,
        variants([
            ["100 g", item[2][0]],
            ["2 × 100 g", item[2][1]]
        ]),
        0,
        "Filete de pollo"
    );
});

const chorizoBurgers = [
    ["Chorizón", "Pan de papa, chorizo de finas hierbas a la parrilla, lechuga, tomate y salsa Smile B.", [17, 24]],
    ["Chorizón Royal", "Pan de papa, chorizo de finas hierbas a la parrilla, jamón, queso edam, huevo, lechuga, tomate y salsa Smile B.", [20, 27]],
    ["Chorizón Hawaiano", "Pan de papa, chorizo de finas hierbas a la parrilla, queso edam, jamón, doble piña en almíbar, lechuga, tomate y salsa Smile B.", [23, 30]],
    ["Chorizón Cheese Bacon", "Pan de papa, chorizo de finas hierbas a la parrilla, doble tocino ahumado, salsa BBQ, queso edam, huevo, lechuga, tomate y salsa Smile B.", [24, 31]],
    ["Chorizón American Cheese Bacon", "Pan de papa, chorizo de finas hierbas a la parrilla, queso cheddar, doble tocino ahumado, salsa BBQ, lechuga, tomate y salsa Smile B.", [24, 31]]
];

chorizoBurgers.forEach((item, index) => {
    addProduct(
        "chorizo-" + index,
        item[0],
        "Chorizo",
        item[1],
        imageBank.chorizo,
        variants([
            ["100 g", item[2][0]],
            ["2 × 100 g", item[2][1]]
        ]),
        0,
        "Hamburguesa de chorizo"
    );
});

const standardFries = [
    ["Opción 01", "Papas amarillas y hot dog frankfurter.", [18, 21, 23]],
    ["Opción 02", "Papas amarillas, hot dog frankfurter y huevo.", [19, 22, 24]],
    ["Opción 03", "Papas amarillas, hot dog frankfurter, plátano frito y huevo.", [21, 24, 26]],
    ["Opción 04", "Papas amarillas, hot dog frankfurter, chorizo de finas hierbas a la parrilla y huevo.", [26, 29, 31]]
];

standardFries.forEach((item, index) => {
    addProduct(
        "fries-standard-" + index,
        item[0],
        "Estandar",
        item[1],
        imageBank.salchipapa,
        variants([
            ["100 g", item[2][0]],
            ["150 g", item[2][1]],
            ["2 × 100 g", item[2][2]]
        ]),
        0,
        "Edición estándar"
    );
});

const exclusiveFries = [
    ["Salchiroyal", "Papas amarillas, hot dog frankfurter, jamón, queso edam y huevo.", [21, 24, 26]],
    ["Champipapas", "Papas amarillas, hot dog frankfurter, queso edam y champiñones (4 uni).", [23, 26, 28]],
    ["Salchipollo", "Papas amarillas, hot dog frankfurter y pollo deshilachado.", [23, 26, 28]],
    ["Salcheese Full", "Papas amarillas, hot dog frankfurter, doble queso cheddar y doble queso edam.", [24, 27, 29]],
    ["Salcheese Bacon", "Papas amarillas, hot dog frankfurter, doble queso edam y doble tocino ahumado.", [24, 27, 29]],
    ["Salchinuggets", "Papas amarillas, hot dog frankfurter y nuggets (6 uni).", [26, 29, 31]],
    ["Choripapas", "Papas amarillas, doble o triple chorizo de finas hierbas a la parrilla.", [27, null, 36]],
    ["Salchicharapa", "Papas amarillas, hot dog frankfurter, plátano frito y cecina ahumada.", [31, 34, 36]],
    ["Salchi Smile B", "Papas amarillas, hot dog frankfurter, queso edam, doble tocino ahumado, chorizo de finas hierbas a la parrilla, nuggets (6 uni) y pollo deshilachado.", [43, 46, 48]]
];

exclusiveFries.forEach((item, index) => {
    const sizes = [
        ["100 g", item[2][0]],
        ["150 g", item[2][1]],
        ["2 × 100 g", item[2][2]]
    ].filter(size => size[1] !== null);

    addProduct(
        "fries-exclusive-" + index,
        item[0],
        "Exclusivas",
        item[1],
        imageBank.salchipapa,
        variants(sizes),
        0,
        "Edición exclusiva"
    );
});

burgerExtras.forEach((item, index) => {
    addProduct(
        "extra-" + index,
        item.name,
        "Adicionales",
        "Adicional disponible exclusivamente para hamburguesas.",
        imageBank.guarniciones,
        [],
        item.price,
        "Adicional"
    );
});

const drinks = [
    ["Guaraná (450 ml)", 4],
    ["Sprite (500 ml)", 4],
    ["Fanta (500 ml)", 4],
    ["Inca Kola (600 ml)", 5],
    ["Coca-Cola (600 ml)", 5],
    ["Chicha Morada (500 ml)", 6]
];

drinks.forEach((item, index) => {
    addProduct(
        "drink-" + index,
        item[0],
        "Bebidas",
        "Bebida para acompañar tu pedido.",
        imageBank.bebidas,
        [],
        item[1],
        "Bebida"
    );
});

const sauces = ["Mayonesa", "Kétchup", "Golf", "Rocoto", "Mostaza", "Aceituna"];

sauces.forEach((name, index) => {
    addProduct(
        "sauce-" + index,
        name,
        "Salsas",
        "Salsa disponible en nuestra carta.",
        imageBank.salsas,
        [],
        0,
        "Salsa"
    );
});

const sides = [
    ["Papas amarillas", 9],
    ["Camotes amarillos", 9],
    ["Nuggets (6 uni)", 9]
];

sides.forEach((item, index) => {
    addProduct(
        "side-" + index,
        item[0],
        "Guarniciones",
        "Guarnición para acompañar tu pedido.",
        imageBank.guarniciones,
        [],
        item[1],
        "Guarnición"
    );
});

const sideUpgrades = [
    { name: "Salsa cheddar (2 oz)", price: 4 },
    { name: "Salsa cheddar (2 oz) y tocino ahumado (2 uni)", price: 8 }
];

let selectedCategory = "Carne";
let activeProduct = null;
let cart = [];

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem("smileCart") || "[]");
        cart = Array.isArray(saved) ? saved : [];
    } catch {
        cart = [];
    }
}

async function apiRequest(endpoint, options = {}) {
    const response = await fetch(SMILE_API + endpoint, {
        ...options,
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "Ocurrió un error");
    }

    return data;
}

function renderCategories() {
    const container = document.getElementById("category-tabs");

    container.innerHTML = categories.map(category => `
        <button class="category-btn ${selectedCategory === category.id ? "active" : ""}"
            data-category="${category.id}">
            ${category.label}
        </button>
    `).join("");

    container.querySelectorAll(".category-btn").forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category;
            renderCategories();
            renderProducts();
        });
    });
}

function renderProducts() {
    const container = document.getElementById("products-grid");
    const filtered = products.filter(product => product.category === selectedCategory);
    const category = categories.find(item => item.id === selectedCategory);

    document.getElementById("category-title").textContent = category.title;
    document.getElementById("product-count").textContent =
        filtered.length + (filtered.length === 1 ? " producto" : " productos");

    container.innerHTML = filtered.map((product, index) => {
        const startingPrice = product.variants.length
            ? Math.min(...product.variants.map(variant => variant.price))
            : product.price;

        const priceText = product.category === "Salsas"
            ? "A elección"
            : "Desde S/ " + startingPrice.toFixed(2);

        return `
            <article class="product-card" style="animation-delay:${index * .04}s">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <span class="product-tag">${product.tag}</span>
                </div>
                <div class="product-details">
                    <h4>${product.name}</h4>
                    <p>${product.description}</p>
                    <div class="product-bottom">
                        <span class="product-price">${priceText}</span>
                        <button class="add-btn" data-product="${product.id}">
                            ${product.category === "Adicionales" ? "AGREGAR +" : "ELEGIR +"}
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    container.querySelectorAll(".add-btn").forEach(button => {
        button.addEventListener("click", () => openProductModal(button.dataset.product));
    });

    activateCardEffects();
}

function isBurger(product) {
    return ["Carne", "Pollo", "Chorizo"].includes(product.category);
}

function isSalchipapa(product) {
    return ["Estandar", "Exclusivas"].includes(product.category);
}

function openProductModal(id) {
    activeProduct = products.find(product => product.id === id);

    if (!activeProduct) return;

    const product = activeProduct;
    const burger = isBurger(product);
    const fries = isSalchipapa(product);
    const side = product.category === "Guarniciones";
    const extra = product.category === "Adicionales";

    let variantHTML = "";

    if (product.variants.length) {
        variantHTML = `
            <div class="option-section">
                <h3>ELIGE EL TAMAÑO</h3>
                <p>Selecciona la presentación. Cada tamaño tiene su propio precio final.</p>
                <div class="option-list">
                    ${product.variants.map((variant, index) => `
                        <label class="option-choice">
                            <span>
                                <input type="radio" name="product-variant" value="${index}" ${index === 0 ? "checked" : ""}>
                                ${variant.name}
                            </span>
                            <strong>S/ ${variant.price.toFixed(2)}</strong>
                        </label>
                    `).join("")}
                </div>
            </div>
        `;
    }

    let extrasHTML = "";

    if (burger) {
        extrasHTML = `
            <div class="option-section">
                <h3>ADICIONALES</h3>
                <p>Los ingredientes que ya vienen en tu hamburguesa están incluidos. Aquí puedes añadir extras opcionales.</p>
                <div class="option-list">
                    ${burgerExtras.map((item, index) => `
                        <label class="option-choice">
                            <span>
                                <input type="checkbox" class="custom-extra" value="${index}">
                                ${item.name}
                            </span>
                            <strong>+ S/ ${item.price.toFixed(2)}</strong>
                        </label>
                    `).join("")}
                </div>
            </div>
        `;
    }

    let extremeHTML = "";

    if (burger) {
        const available = extremeOptions
            .map((item, index) => ({ ...item, index }))
            .filter(item => item.types.includes(product.category));

        extremeHTML = `
            <div class="option-section">
                <h3>¡HAZLO EXTREMO!</h3>
                <p>Agrega proteína extra a tu hamburguesa.</p>
                <div class="option-list">
                    ${available.map(item => `
                        <label class="option-choice">
                            <span>
                                <input type="checkbox" class="extreme-extra" value="${item.index}">
                                ${item.name}
                            </span>
                            <strong>+ S/ ${item.price.toFixed(2)}</strong>
                        </label>
                    `).join("")}
                </div>
            </div>
        `;
    }

    let sideHTML = "";

    if (side) {
        sideHTML = `
            <div class="option-section">
                <h3>PERSONALIZA TU GUARNICIÓN</h3>
                <p>Elige una mejora opcional o conserva tu guarnición original.</p>
                <div class="option-list">
                    ${sideUpgrades.map((item, index) => `
                        <label class="option-choice">
                            <span>
                                <input type="radio" name="side-upgrade" value="${index}">
                                ${item.name}
                            </span>
                            <strong>+ S/ ${item.price.toFixed(2)}</strong>
                        </label>
                    `).join("")}
                </div>
            </div>
        `;
    }

    const explanation = fries
        ? "Esta salchipapa ya incluye los ingredientes indicados en su descripción. Solo debes elegir el tamaño."
        : burger
            ? "La receta original ya incluye los ingredientes indicados. Los adicionales y proteínas extra son opcionales."
            : side
                ? "Selecciona tu guarnición y, si deseas, una de las mejoras disponibles."
                : extra
                    ? "Este adicional se puede agregar a una hamburguesa."
                    : product.category === "Salsas"
                        ? "El documento no indica un precio individual para las salsas."
                        : "Selecciona tu producto para agregarlo al pedido.";

    const content = document.getElementById("product-modal-content");

    content.innerHTML = `
        <div class="modal-product-top">
            <img src="${product.image}" alt="${product.name}">
            <div>
                <span class="eyebrow">${product.tag}</span>
                <h2>${product.name}</h2>
                <p>${product.description}</p>
            </div>
        </div>
        <p class="modal-explanation">${explanation}</p>
        ${variantHTML}
        ${extrasHTML}
        ${extremeHTML}
        ${sideHTML}
        <div class="modal-product-total">
            <span>Total de tu selección</span>
            <strong id="modal-total">S/ 0.00</strong>
        </div>
        <button class="modal-add-btn" id="confirm-product">
            AGREGAR A MI PEDIDO +
        </button>
    `;

    document.getElementById("product-modal").classList.add("show");

    content.querySelectorAll("input").forEach(input => {
        input.addEventListener("change", updateModalTotal);
    });

    document.getElementById("confirm-product").addEventListener("click", confirmProduct);

    updateModalTotal();
}

function getModalSelection() {
    const product = activeProduct;

    let basePrice = product.price;
    let selectedVariant = null;

    const selectedSize = document.querySelector('input[name="product-variant"]:checked');

    if (selectedSize && product.variants.length) {
        selectedVariant = product.variants[Number(selectedSize.value)];
        basePrice = selectedVariant.price;
    }

    let extras = [];
    let extreme = [];
    let upgrade = null;

    if (isBurger(product)) {
        extras = [...document.querySelectorAll(".custom-extra:checked")]
            .map(input => burgerExtras[Number(input.value)]);

        extreme = [...document.querySelectorAll(".extreme-extra:checked")]
            .map(input => extremeOptions[Number(input.value)]);
    }

    if (product.category === "Guarniciones") {
        const selectedUpgrade = document.querySelector('input[name="side-upgrade"]:checked');

        if (selectedUpgrade) {
            upgrade = sideUpgrades[Number(selectedUpgrade.value)];
        }
    }

    const extrasTotal = extras.reduce((sum, item) => sum + item.price, 0);
    const extremeTotal = extreme.reduce((sum, item) => sum + item.price, 0);
    const upgradeTotal = upgrade ? upgrade.price : 0;

    return {
        selectedVariant,
        extras,
        extreme,
        upgrade,
        total: basePrice + extrasTotal + extremeTotal + upgradeTotal
    };
}

function updateModalTotal() {
    if (!activeProduct) return;

    document.getElementById("modal-total").textContent =
        "S/ " + getModalSelection().total.toFixed(2);
}

function confirmProduct() {
    if (!activeProduct) return;

    const product = activeProduct;
    const selection = getModalSelection();

    if (product.variants.length && !selection.selectedVariant) {
        showToast("Selecciona un tamaño antes de continuar.");
        return;
    }

    const details = [
        selection.selectedVariant ? "Tamaño: " + selection.selectedVariant.name : "",
        ...selection.extras.map(item => "Adicional: " + item.name),
        ...selection.extreme.map(item => "Hazlo extremo: " + item.name),
        selection.upgrade ? "Mejora: " + selection.upgrade.name : ""
    ].filter(Boolean);

    cart.push({
        cartId: makeId(),
        productId: product.id,
        name: product.name,
        image: product.image,
        details,
        price: selection.total,
        quantity: 1
    });

    saveCart();
    closeProductModal();
    showToast(product.name + " agregado a tu pedido.");
    animateCart();
}

function makeId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function closeProductModal() {
    document.getElementById("product-modal").classList.remove("show");
    activeProduct = null;
}

function saveCart() {
    localStorage.setItem("smileCart", JSON.stringify(cart));
    updateCart();
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-counter").textContent = count;
    document.getElementById("cart-subtitle").textContent =
        count === 1 ? "Tienes 1 producto en tu pedido." : "Tienes " + count + " productos en tu pedido.";

    const container = document.getElementById("cart-items");

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <p>Tu carrito está esperando algo delicioso.</p>
                <p>Explora nuestra carta y encuentra tu favorito.</p>
            </div>
        `;
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img class="cart-thumb" src="${item.image}" alt="${item.name}">
                <div>
                    <h4>${item.name}</h4>
                    <p>${item.details.length ? item.details.join(" · ") : "Producto individual"}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button data-action="minus" data-id="${item.cartId}">−</button>
                            <span>${item.quantity}</span>
                            <button data-action="plus" data-id="${item.cartId}">+</button>
                        </div>
                        <button class="remove-item" data-action="remove" data-id="${item.cartId}">
                            ELIMINAR
                        </button>
                    </div>
                </div>
                <strong class="cart-item-price">
                    S/ ${(item.price * item.quantity).toFixed(2)}
                </strong>
            </div>
        `).join("");
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("cart-subtotal").textContent = "S/ " + total.toFixed(2);
    document.getElementById("cart-total").textContent = "S/ " + total.toFixed(2);
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.cartId === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.cartId !== id);
    }

    saveCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.cartId !== id);
    saveCart();
    showToast("Producto eliminado del pedido.");
}

function toggleCart() {
    document.getElementById("cart-panel").classList.add("open");
    document.getElementById("cart-overlay").classList.add("show");
}

function closeCart() {
    document.getElementById("cart-panel").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("show");
}

function animateCart() {
    const button = document.getElementById("cart-open");

    button.classList.remove("bump");
    void button.offsetWidth;
    button.classList.add("bump");
}

function checkout() {
    if (cart.length === 0) {
        showToast("Tu carrito está vacío.");
        return;
    }

    closeCart();

    const modal = document.getElementById("order-modal");

    if (!modal) {
        showToast("No se encontró el formulario de pedidos en el HTML.");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalElement = document.getElementById("order-total");

    if (totalElement) {
        totalElement.textContent = "S/ " + total.toFixed(2);
    }

    modal.classList.add("show");
}

async function submitOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        showToast("Tu carrito está vacío.");
        return;
    }

    const customerName = document.getElementById("order-name").value.trim();
    const phone = document.getElementById("order-phone").value.trim();
    const address = document.getElementById("order-address").value.trim();
    const note = document.getElementById("order-note").value.trim();

    if (!customerName || !phone || !address) {
        showToast("Completa tus datos para continuar.");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = {
        customerName,
        phone,
        address,
        note,
        items: cart.map(item => ({
            name: item.name,
            details: item.details,
            quantity: item.quantity,
            price: item.price
        })),
        total
    };

    const button = document.querySelector("#order-form button[type='submit']");
    let whatsappWindow = null;

    if (button) {
        button.disabled = true;
        button.textContent = "REGISTRANDO PEDIDO...";
    }

    try {
        const result = await apiRequest("/orders", {
            method: "POST",
            body: JSON.stringify(order)
        });

        const message = [
            "¡Hola! Quiero realizar un pedido en SMILE.",
            "",
            "Pedido N.º: " + result.orderId,
            "Cliente: " + customerName,
            "Teléfono: " + phone,
            "Dirección: " + address,
            "",
            "PRODUCTOS:",
            ...order.items.map(item =>
                item.quantity + " x " + item.name +
                "\n" + item.details.join(", ") +
                "\nS/ " + (item.price * item.quantity).toFixed(2)
            ),
            "",
            "TOTAL: S/ " + total.toFixed(2),
            note ? "\nNota: " + note : ""
        ].join("\n");

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        whatsappWindow = window.open(whatsappURL, "_blank");

        if (!whatsappWindow) {
            showToast("Pedido guardado. Permite las ventanas emergentes para abrir WhatsApp.");
        }

        cart = [];
        saveCart();

        document.getElementById("order-form").reset();
        document.getElementById("order-modal").classList.remove("show");

        showToast("Pedido registrado correctamente.");

    } catch (error) {
        showToast(error.message);
    } finally {
        if (button) {
            button.disabled = false;
            button.textContent = "CONFIRMAR PEDIDO";
        }
    }
}

function showToast(message) {
    const container = document.getElementById("toast-container");

    if (!container) {
        alert(message);
        return;
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
}

function openLogin() {
    document.getElementById("login-modal").classList.add("show");
}

function closeLogin() {
    document.getElementById("login-modal").classList.remove("show");
}

async function loginSmile(event) {
    event.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    try {
        await apiRequest("/login", {
            method: "POST",
            body: JSON.stringify({ username, password })
        });

        closeLogin();
        showToast("Inicio de sesión exitoso.");

        const panel = document.getElementById("admin-panel");

        if (panel) {
            panel.classList.add("show");
            await loadAdminSummary();
        }

    } catch (error) {
        showToast(error.message);
    }
}

async function checkAdminSession() {
    try {
        await apiRequest("/session");

        const panel = document.getElementById("admin-panel");

        if (panel) {
            panel.classList.add("show");
            await loadAdminSummary();
        }
    } catch {
        return;
    }
}

async function loadAdminSummary() {
    const monthInput = document.getElementById("admin-month");

    if (!monthInput || !monthInput.value) return;

    try {
        const data = await apiRequest(
            "/summary?month=" + encodeURIComponent(monthInput.value)
        );

        document.getElementById("admin-income").textContent =
            "S/ " + Number(data.ingresos).toFixed(2);

        document.getElementById("admin-expenses").textContent =
            "S/ " + Number(data.gastos).toFixed(2);

        document.getElementById("admin-profit").textContent =
            "S/ " + Number(data.ganancia).toFixed(2);

    } catch (error) {
        showToast(error.message);
    }
}

async function registerAdminRecord(event, endpoint) {
    event.preventDefault();

    const form = event.currentTarget;
    const description = form.querySelector("[name='description']").value.trim();
    const amount = Number(form.querySelector("[name='amount']").value);

    try {
        await apiRequest("/" + endpoint, {
            method: "POST",
            body: JSON.stringify({ description, amount })
        });

        form.reset();

        showToast(endpoint === "sales"
            ? "Venta registrada correctamente."
            : "Gasto registrado correctamente."
        );

        await loadAdminSummary();

    } catch (error) {
        showToast(error.message);
    }
}

async function logoutSmile() {
    try {
        await apiRequest("/logout", {
            method: "POST"
        });

        document.getElementById("admin-panel").classList.remove("show");
        showToast("Sesión cerrada correctamente.");

    } catch (error) {
        showToast(error.message);
    }
}

function toggleMenu() {
    document.getElementById("nav-links").classList.toggle("show");
}

function activateScrollEffects() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .12 });

    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });
}

function activateNavbar() {
    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });
}

function activateCursor() {
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.addEventListener("mousemove", event => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        dot.style.left = mouseX + "px";
        dot.style.top = mouseY + "px";
    });

    function animateRing() {
        ringX += (mouseX - ringX) * .17;
        ringY += (mouseY - ringY) * .17;

        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";

        requestAnimationFrame(animateRing);
    }

    animateRing();

    document.addEventListener("mouseover", event => {
        ring.classList.toggle(
            "active",
            Boolean(event.target.closest("a, button, .product-card, label"))
        );
    });
}

function activateCardEffects() {
    if (window.matchMedia("(hover: none)").matches) return;

    document.querySelectorAll(".product-card").forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateX = (rect.height / 2 - y) / 55;
            const rotateY = (x - rect.width / 2) / 55;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}

function activateMagneticButtons() {
    if (window.matchMedia("(hover: none)").matches) return;

    document.querySelectorAll(".magnetic").forEach(button => {
        button.addEventListener("mousemove", event => {
            const rect = button.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;

            button.style.transform = `translate(${x * .12}px, ${y * .12}px)`;
        });

        button.addEventListener("mouseleave", () => {
            button.style.transform = "";
        });
    });
}

function activateHeroMovement() {
    if (window.matchMedia("(hover: none)").matches) return;

    const hero = document.querySelector(".hero");
    const image = document.querySelector(".hero-burger");

    if (!hero || !image) return;

    hero.addEventListener("mousemove", event => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;

        image.style.translate = `${x * 17}px ${y * 17}px`;
    });

    hero.addEventListener("mouseleave", () => {
        image.style.translate = "";
    });
}

function activateCinematicBurger() {
    const section = document.getElementById("cinematic");
    const stage = document.getElementById("cinematic-stage");
    const burger = document.getElementById("cinematic-burger");

    if (!section || !stage || !burger) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                section.classList.add("visible");
                observer.unobserve(section);
            }
        });
    }, { threshold: .15 });

    observer.observe(section);

    if (window.matchMedia("(hover: none)").matches) return;

    stage.addEventListener("mousemove", event => {
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;

        burger.style.transform =
            `translate(${x * 24}px, ${y * 24}px) rotate(${x * 5}deg) scale(1.04)`;
    });

    stage.addEventListener("mouseleave", () => {
        burger.style.transform = "";
    });
}

function activateModalBackground() {
    document.querySelectorAll(".modal-overlay").forEach(modal => {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                modal.classList.remove("show");
                activeProduct = null;
            }
        });
    });
}

function activateEvents() {
    document.getElementById("cart-open").addEventListener("click", toggleCart);
    document.getElementById("cart-close").addEventListener("click", closeCart);
    document.getElementById("cart-overlay").addEventListener("click", closeCart);

    document.getElementById("product-close").addEventListener("click", closeProductModal);

    document.getElementById("login-open").addEventListener("click", openLogin);
    document.getElementById("login-close").addEventListener("click", closeLogin);

    document.getElementById("menu-toggle").addEventListener("click", toggleMenu);

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            document.getElementById("nav-links").classList.remove("show");
        });
    });

    document.getElementById("checkout-button").addEventListener("click", checkout);

    document.getElementById("cart-items").addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = button.dataset.id;
        const action = button.dataset.action;

        if (action === "plus") changeQuantity(id, 1);
        if (action === "minus") changeQuantity(id, -1);
        if (action === "remove") removeItem(id);
    });

    document.getElementById("login-form").addEventListener("submit", loginSmile);

    const orderForm = document.getElementById("order-form");

    if (orderForm) {
        orderForm.addEventListener("submit", submitOrder);
    }

    const adminMonth = document.getElementById("admin-month");

    if (adminMonth) {
        adminMonth.value = new Date().toISOString().slice(0, 7);
        adminMonth.addEventListener("change", loadAdminSummary);
    }

    const adminRefresh = document.getElementById("admin-refresh");

    if (adminRefresh) {
        adminRefresh.addEventListener("click", loadAdminSummary);
    }

    const saleForm = document.getElementById("admin-sale-form");

    if (saleForm) {
        saleForm.addEventListener("submit", event =>
            registerAdminRecord(event, "sales")
        );
    }

    const expenseForm = document.getElementById("admin-expense-form");

    if (expenseForm) {
        expenseForm.addEventListener("submit", event =>
            registerAdminRecord(event, "expenses")
        );
    }

    const logoutButton = document.getElementById("admin-logout");

    if (logoutButton) {
        logoutButton.addEventListener("click", logoutSmile);
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeCart();
            closeProductModal();
            closeLogin();

            const orderModal = document.getElementById("order-modal");
            const adminPanel = document.getElementById("admin-panel");

            if (orderModal) orderModal.classList.remove("show");
            if (adminPanel) adminPanel.classList.remove("show");
        }
    });
}

function startLoader() {
    const loader = document.getElementById("loader");

    if (!loader) return;

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("hidden");
            document.body.classList.remove("loading");
        }, 500);
    });

    setTimeout(() => {
        loader.classList.add("hidden");
        document.body.classList.remove("loading");
    }, 3000);
}

function initializeSmile() {
    loadCart();

    renderCategories();
    renderProducts();
    updateCart();

    activateScrollEffects();
    activateNavbar();
    activateCursor();
    activateMagneticButtons();
    activateHeroMovement();
    activateCinematicBurger();
    activateModalBackground();
    activateEvents();
    startLoader();

    checkAdminSession();
}

document.addEventListener("DOMContentLoaded", initializeSmile);
