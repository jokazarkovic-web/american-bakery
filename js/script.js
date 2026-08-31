const PRODUCTS = {
    "Artisan Sourdough": {
        price: 7,
        image: "images/artisansourdough.jpg",
        category: "bread",
        mood: "buttery",
        pair: "Perfect with butter & coffee"
    },

    "Butter Croissant": {
        price: 4.5,
        image: "images/buttercroissant.jpg",
        category: "pastries",
        mood: "buttery",
        pair: "Best with Fresh Brewed Coffee"
    },

    "Chocolate Chip Cookie": {
        price: 3.5,
        image: "images/chocolatechipcookie.jpg",
        category: "desserts",
        mood: "chocolate",
        pair: "Perfect with coffee"
    },

    "Cinnamon Roll": {
        price: 5,
        image: "images/cinnamonroll.jpg",
        category: "pastries",
        mood: "sweet",
        pair: "Best warm with coffee"
    },

    "Signature Custom Cake": {
        price: 42,
        image: "images/signaturecake.jpg",
        category: "cakes",
        mood: "sweet",
        pair: "Made for celebrations"
    },

    "Fresh Brewed Coffee": {
        price: 3.5,
        image: "images/coffee.jpg",
        category: "drinks",
        mood: "coffee",
        pair: "Pairs with almost everything"
    },

    "Classic Baguette": {
        price: 5,
        image: "images/classicbaguette.jpg",
        category: "bread",
        mood: "buttery",
        pair: "Try with butter or jam"
    },

    "Blueberry Muffin": {
        price: 4,
        image: "images/blueberrymuffin.jpg",
        category: "pastries",
        mood: "sweet",
        pair: "Perfect with coffee"
    },

    "New York Cheesecake": {
        price: 7.5,
        image: "images/newyorkcheesecake.jpg",
        category: "desserts",
        mood: "sweet",
        pair: "Lovely with coffee"
    },

    "Fresh Croissants": {
        price: 6,
        image: "images/croissants.jpg",
        category: "pastries",
        mood: "buttery",
        pair: "Share with coffee"
    }
};


/* =========================
   SAVED DATA
========================= */

let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

let favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

let discount = 0;

let loyalty =
    Number(
        localStorage.getItem("loyalty") || 120
    );

let boxSelections = [];


/* =========================
   SAVE CART
========================= */

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


/* =========================
   SAVE FAVORITES
========================= */

function saveFavorites() {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}


/* =========================
   HEADER COUNTERS
========================= */

function updateCounts() {

    const cartTotal =
        cart.reduce(
            function(total, item) {

                return (
                    total +
                    (item.quantity || 1)
                );

            },
            0
        );


    document
        .querySelectorAll("#cartCount")
        .forEach(
            function(element) {

                element.textContent =
                    cartTotal;

            }
        );


    document
        .querySelectorAll("#favoriteCount")
        .forEach(
            function(element) {

                element.textContent =
                    favorites.length;

            }
        );

}


/* =========================
   TOAST MESSAGE
========================= */

function showToast(text) {

    let message =
        document.getElementById("toast");


    if (!message) {

        message =
            document.createElement("div");


        message.id = "toast";


        Object.assign(
            message.style,
            {
                position: "fixed",
                right: "24px",
                bottom: "82px",
                zIndex: "2000",

                padding: "14px 20px",

                borderRadius: "50px",

                background: "#40343c",

                color: "#ffffff",

                fontSize: "11px",

                boxShadow:
                    "0 12px 30px rgba(0,0,0,.15)"
            }
        );


        document.body.appendChild(
            message
        );

    }


    message.textContent = text;

    message.style.display = "block";


    setTimeout(
        function() {

            message.style.display =
                "none";

        },
        1700
    );

}


/* =========================
   ADD TO CART
========================= */

function addToCart(
    name,
    price,
    image
) {

    const existing =
        cart.find(
            function(item) {

                return item.name === name;

            }
        );


    if (existing) {

        existing.quantity =
            (existing.quantity || 1) + 1;

    } else {

        cart.push({
            name: name,
            price: Number(price),
            image: image,
            quantity: 1
        });

    }


    loyalty += Math.max(
        1,
        Math.round(
            Number(price)
        )
    );


    localStorage.setItem(
        "loyalty",
        String(loyalty)
    );


    saveCart();

    updateCounts();

    displayCart();

    renderLoyalty();

    showToast(
        "✨ Added to your cart!"
    );

}


/* =========================
   CHANGE QUANTITY
========================= */

function changeQuantity(
    index,
    amount
) {

    cart[index].quantity =
        (cart[index].quantity || 1)
        + amount;


    if (
        cart[index].quantity <= 0
    ) {

        cart.splice(
            index,
            1
        );

    }


    saveCart();

    updateCounts();

    displayCart();

}


/* =========================
   REMOVE CART ITEM
========================= */

function removeItem(index) {

    cart.splice(
        index,
        1
    );


    saveCart();

    updateCounts();

    displayCart();

}


/* =========================
   DISPLAY CART
========================= */

function displayCart() {

    const container =
        document.getElementById(
            "cartItems"
        );


    if (!container) {

        return;

    }


    const empty =
        document.getElementById(
            "emptyCart"
        );


    container.innerHTML = "";


    if (cart.length === 0) {

        if (empty) {

            empty.style.display =
                "block";

        }


        updateSummary();

        return;

    }


    if (empty) {

        empty.style.display =
            "none";

    }


    cart.forEach(
        function(item, index) {

            const quantity =
                item.quantity || 1;


            const meta =
                PRODUCTS[item.name];


            const description =
                meta
                    ? meta.pair
                    : "Freshly baked at American Bakery";


            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "cart-item";


            element.innerHTML = `

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >


                <div>

                    <h3>
                        ${item.name}
                    </h3>


                    <p>
                        ${description}
                    </p>


                    <div class="quantity">

                        <button
                            onclick="changeQuantity(${index}, -1)"
                        >
                            −
                        </button>


                        <span>
                            ${quantity}
                        </span>


                        <button
                            onclick="changeQuantity(${index}, 1)"
                        >
                            +
                        </button>

                    </div>


                    <button
                        class="remove-btn"
                        onclick="removeItem(${index})"
                    >
                        REMOVE
                    </button>

                </div>


                <div class="item-price">

                    $${(
                        Number(item.price) *
                        quantity
                    ).toFixed(2)}

                </div>

            `;


            container.appendChild(
                element
            );

        }
    );


    updateSummary();

}


/* =========================
   CART SUMMARY
========================= */

function updateSummary() {

    const subtotal =
        cart.reduce(
            function(total, item) {

                return (
                    total +
                    Number(item.price) *
                    (item.quantity || 1)
                );

            },
            0
        );


    const discountedSubtotal =
        subtotal *
        (1 - discount);


    const tax =
        discountedSubtotal *
        0.10;


    const total =
        discountedSubtotal +
        tax;


    const subtotalElement =
        document.getElementById(
            "subtotal"
        );


    const taxElement =
        document.getElementById(
            "tax"
        );


    const totalElement =
        document.getElementById(
            "total"
        );


    if (subtotalElement) {

        subtotalElement.textContent =
            "$" +
            discountedSubtotal.toFixed(2);

    }


    if (taxElement) {

        taxElement.textContent =
            "$" +
            tax.toFixed(2);

    }


    if (totalElement) {

        totalElement.textContent =
            "$" +
            total.toFixed(2);

    }


    updateDeliveryProgress(
        subtotal
    );

}


/* =========================
   FREE DELIVERY
========================= */

function updateDeliveryProgress(
    subtotal
) {

    const bar =
        document.getElementById(
            "deliveryProgress"
        );


    const message =
        document.getElementById(
            "deliveryMessage"
        );


    if (bar) {

        bar.style.width =
            Math.min(
                100,
                subtotal / 50 * 100
            ) + "%";

    }


    if (message) {

        if (subtotal >= 50) {

            message.textContent =
                "✨ You unlocked free delivery!";

        } else {

            message.textContent =
                "Add $" +
                (50 - subtotal).toFixed(2) +
                " more for free delivery";

        }

    }

}


/* =========================
   PROMO CODE
========================= */

function applyPromo() {

    const input =
        document.getElementById(
            "promoInput"
        );


    if (!input) {

        return;

    }


    const code =
        input.value
            .trim()
            .toUpperCase();


    if (code === "SWEET10") {

        discount = 0.10;


        showToast(
            "✨ SWEET10 applied — 10% off!"
        );

    } else {

        discount = 0;


        showToast(
            "Promo code not valid"
        );

    }


    updateSummary();

}


/* =========================
   CHECKOUT
========================= */

function checkout() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty"
        );

        return;

    }


    const message =
        document.getElementById(
            "checkoutMessage"
        );


    if (message) {

        message.style.display =
            "block";

    }


    setTracker(0);


    showToast(
        "🥐 Order received!"
    );

}


/* =========================
   ORDER TRACKER
========================= */

function setTracker(step) {

    const steps =
        document.querySelectorAll(
            ".track-step"
        );


    steps.forEach(
        function(element, index) {

            element.classList.remove(
                "active",
                "done"
            );


            if (index < step) {

                element.classList.add(
                    "done"
                );

            }


            if (index === step) {

                element.classList.add(
                    "active"
                );

            }

        }
    );

}


/* =========================
   FAVORITES
========================= */

function toggleFavorite(
    name,
    button
) {

    if (
        favorites.includes(name)
    ) {

        favorites =
            favorites.filter(
                function(item) {

                    return item !== name;

                }
            );

    } else {

        favorites.push(name);

    }


    saveFavorites();

    syncFavoriteButtons();

    updateCounts();

    renderFavorites();


    if (
        favorites.includes(name)
    ) {

        showToast(
            "♡ Saved to favorites"
        );

    } else {

        showToast(
            "Removed from favorites"
        );

    }

}


/* =========================
   FAVORITE HEARTS
========================= */

function syncFavoriteButtons() {

    document
        .querySelectorAll(
            "[data-favorite]"
        )
        .forEach(
            function(button) {

                const name =
                    button.dataset.favorite;


                button.classList.toggle(
                    "active",
                    favorites.includes(name)
                );

            }
        );

}


/* =========================
   CLEAR FAVORITES
========================= */

function clearFavorites() {

    favorites = [];


    saveFavorites();

    syncFavoriteButtons();

    updateCounts();

    renderFavorites();


    showToast(
        "Favorites cleared"
    );

}


/* =========================
   FAVORITES PAGE
========================= */

function renderFavorites() {

    const grid =
        document.getElementById(
            "favoritesGrid"
        );


    const empty =
        document.getElementById(
            "favoritesEmpty"
        );


    if (!grid) {

        return;

    }


    grid.innerHTML = "";


    if (
        favorites.length === 0
    ) {

        if (empty) {

            empty.style.display =
                "block";

        }


        return;

    }


    if (empty) {

        empty.style.display =
            "none";

    }


    favorites.forEach(
        function(name) {

            const product =
                PRODUCTS[name];


            if (!product) {

                return;

            }


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "product-card";


            card.innerHTML = `

                <button
                    class="wish-btn active"
                    data-favorite="${name}"
                    onclick="toggleFavorite('${name}', this)"
                >
                    ♡
                </button>


                <img
                    src="${product.image}"
                    alt="${name}"
                >


                <div class="product-info">

                    <h3>
                        ${name}
                    </h3>


                    <p>
                        ${product.pair}
                    </p>


                    <div class="product-bottom">

                        <span class="price">
                            $${product.price.toFixed(2)}
                        </span>


                        <button
                            class="add-btn"
                            onclick="addToCart(
                                '${name}',
                                ${product.price},
                                '${product.image}'
                            )"
                        >
                            ADD TO CART
                        </button>

                    </div>

                </div>

            `;


            grid.appendChild(
                card
            );

        }
    );

}


/* =========================
   MENU SEARCH + FILTER
========================= */

function setupMenuTools() {

    const search =
        document.getElementById(
            "menuSearch"
        );


    const cards =
        [
            ...document.querySelectorAll(
                ".menu-product"
            )
        ];


    if (
        cards.length === 0
    ) {

        return;

    }


    function applyFilters() {

        const searchText =
            search
                ? search.value
                    .toLowerCase()
                    .trim()
                : "";


        const categoryButton =
            document.querySelector(
                ".filter-btn.active"
            );


        const moodButton =
            document.querySelector(
                ".mood-btn.active"
            );


        const category =
            categoryButton
                ? categoryButton.dataset.filter
                : "all";


        const mood =
            moodButton
                ? moodButton.dataset.mood
                : "all";


        cards.forEach(
            function(card) {

                const name =
                    card.dataset.name
                        .toLowerCase();


                const cardCategory =
                    card.dataset.category;


                const cardMood =
                    card.dataset.mood;


                const searchMatches =
                    name.includes(
                        searchText
                    );


                const categoryMatches =
                    category === "all" ||
                    cardCategory === category;


                const moodMatches =
                    mood === "all" ||
                    cardMood === mood;


                card.style.display =
                    searchMatches &&
                    categoryMatches &&
                    moodMatches
                        ? "block"
                        : "none";

            }
        );

    }


    if (search) {

        search.addEventListener(
            "input",
            applyFilters
        );

    }


    document
        .querySelectorAll(
            ".filter-btn"
        )
        .forEach(
            function(button) {

                button.addEventListener(
                    "click",
                    function() {

                        document
                            .querySelectorAll(
                                ".filter-btn"
                            )
                            .forEach(
                                function(other) {

                                    other.classList.remove(
                                        "active"
                                    );

                                }
                            );


                        button.classList.add(
                            "active"
                        );


                        applyFilters();

                    }
                );

            }
        );


    document
        .querySelectorAll(
            ".mood-btn[data-mood]"
        )
        .forEach(
            function(button) {

                button.addEventListener(
                    "click",
                    function() {

                        document
                            .querySelectorAll(
                                ".mood-btn[data-mood]"
                            )
                            .forEach(
                                function(other) {

                                    other.classList.remove(
                                        "active"
                                    );

                                }
                            );


                        button.classList.add(
                            "active"
                        );


                        applyFilters();

                    }
                );

            }
        );

}


/* =========================
   FAQ
========================= */

function setupFAQ() {

    document
        .querySelectorAll(
            ".question > button"
        )
        .forEach(
            function(button) {

                button.addEventListener(
                    "click",
                    function() {

                        button
                            .parentElement
                            .classList
                            .toggle(
                                "open"
                            );

                    }
                );

            }
        );

}


/* =========================
   FORMS
========================= */

function setupForms() {

    document
        .querySelectorAll(
            ".newsletter-form"
        )
        .forEach(
            function(form) {

                form.addEventListener(
                    "submit",
                    function(event) {

                        event.preventDefault();


                        showToast(
                            "💌 You're on the list!"
                        );


                        form.reset();

                    }
                );

            }
        );


    const contactForm =
        document.getElementById(
            "contactForm"
        );


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                const message =
                    document.getElementById(
                        "successMessage"
                    );


                if (message) {

                    message.style.display =
                        "block";

                }


                contactForm.reset();

            }
        );

    }


    const cakeForm =
        document.getElementById(
            "cakeForm"
        );


    if (cakeForm) {

        cakeForm.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                showToast(
                    "🎂 Cake request saved!"
                );


                cakeForm.reset();

            }
        );

    }

}


/* =========================
   REVEAL ANIMATIONS
========================= */

function setupReveal() {

    const elements =
        document.querySelectorAll(
            ".reveal"
        );


    if (
        !(
            "IntersectionObserver"
            in window
        )
    ) {

        elements.forEach(
            function(element) {

                element.classList.add(
                    "visible"
                );

            }
        );


        return;

    }


    const observer =
        new IntersectionObserver(

            function(entries) {

                entries.forEach(
                    function(entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target
                                .classList
                                .add(
                                    "visible"
                                );

                        }

                    }
                );

            },

            {
                threshold: 0.08
            }

        );


    elements.forEach(
        function(element) {

            observer.observe(
                element
            );

        }
    );

}


/* =========================
   BACK TO TOP
========================= */

function setupBackTop() {

    const button =
        document.getElementById(
            "backTop"
        );


    if (!button) {

        return;

    }


    window.addEventListener(
        "scroll",
        function() {

            button.style.display =
                window.scrollY > 500
                    ? "block"
                    : "none";

        }
    );


    button.addEventListener(
        "click",
        function() {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================
   OPEN / CLOSED STATUS
========================= */

function setupOpeningStatus() {

    const element =
        document.getElementById(
            "openStatus"
        );


    if (!element) {

        return;

    }


    const hour =
        new Date().getHours();


    const open =
        hour >= 7 &&
        hour < 20;


    element.innerHTML = `

        <span
            class="open-dot"
            style="
                background:
                ${
                    open
                        ? "#7bbf8a"
                        : "#d18a8a"
                }
            "
        ></span>

        ${
            open
                ? "OPEN NOW · 7 AM–8 PM"
                : "CLOSED · OPENS AT 7 AM"
        }

    `;

}


/* =========================
   MOBILE MENU
========================= */

function setupMobileMenu() {

    const button =
        document.getElementById(
            "menuToggle"
        );


    const panel =
        document.getElementById(
            "mobilePanel"
        );


    if (
        !button ||
        !panel
    ) {

        return;

    }


    button.addEventListener(
        "click",
        function() {

            panel.classList.toggle(
                "open"
            );


            button.textContent =
                panel.classList.contains(
                    "open"
                )
                    ? "×"
                    : "☰";

        }
    );


    panel
        .querySelectorAll("a")
        .forEach(
            function(link) {

                link.addEventListener(
                    "click",
                    function() {

                        panel.classList.remove(
                            "open"
                        );


                        button.textContent =
                            "☰";

                    }
                );

            }
        );

}


/* =========================
   LOYALTY
========================= */

function renderLoyalty() {

    document
        .querySelectorAll(
            "[data-loyalty]"
        )
        .forEach(
            function(element) {

                element.textContent =
                    loyalty;

            }
        );

}


/* =========================
   BUILD YOUR BOX
========================= */

function toggleBoxItem(
    name,
    image,
    price,
    element
) {

    const size =
        document.getElementById(
            "boxSize"
        );


    const max =
        Number(
            size
                ? size.value
                : 4
        );


    const index =
        boxSelections.findIndex(
            function(item) {

                return item.name === name;

            }
        );


    if (index >= 0) {

        boxSelections.splice(
            index,
            1
        );


        element.classList.remove(
            "selected"
        );

    } else {

        if (
            boxSelections.length >= max
        ) {

            showToast(
                "Choose only " +
                max +
                " items"
            );

            return;

        }


        boxSelections.push({
            name: name,
            image: image,
            price: price
        });


        element.classList.add(
            "selected"
        );

    }


    updateBoxCounter();

}


/* =========================
   BOX COUNTER
========================= */

function updateBoxCounter() {

    const size =
        document.getElementById(
            "boxSize"
        );


    const counter =
        document.getElementById(
            "boxCounter"
        );


    if (!counter) {

        return;

    }


    const max =
        Number(
            size
                ? size.value
                : 4
        );


    counter.textContent =
        boxSelections.length +
        " / " +
        max +
        " selected";

}


/* =========================
   CHANGE BOX SIZE
========================= */

function changeBoxSize() {

    boxSelections = [];


    document
        .querySelectorAll(
            ".box-option"
        )
        .forEach(
            function(option) {

                option.classList.remove(
                    "selected"
                );

            }
        );


    updateBoxCounter();

}


/* =========================
   ADD BOX TO CART
========================= */

function addBoxToCart() {

    const size =
        document.getElementById(
            "boxSize"
        );


    const max =
        Number(
            size
                ? size.value
                : 4
        );


    if (
        boxSelections.length !== max
    ) {

        showToast(
            "Please choose " +
            max +
            " items"
        );

        return;

    }


    const boxPrice =
        max === 4
            ? 16
            : 22;


    addToCart(
        "Build Your Box (" +
        max +
        ")",
        boxPrice,
        "images/croissants.jpg"
    );


    changeBoxSize();

}


/* =========================
   GIFT CARD
========================= */

function addGiftCard(amount) {

    addToCart(
        "Gift Card $" + amount,
        amount,
        "images/logo.jpg"
    );

}


/* =========================
   START
========================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateCounts();

        displayCart();

        syncFavoriteButtons();

        renderFavorites();

        setupMenuTools();

        setupFAQ();

        setupForms();

        setupReveal();

        setupBackTop();

        setupOpeningStatus();

        setupMobileMenu();

        renderLoyalty();

        updateBoxCounter();

    }
);