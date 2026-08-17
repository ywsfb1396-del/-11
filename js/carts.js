let productsInCrat = localStorage.getItem("productsInCrat");

let Allproducts = document.querySelector(".products");

let products = productsInCrat
    ? JSON.parse(productsInCrat)
    : [];


// ======================================================
// GET PRICE
// ======================================================

function getPrice(price) {

    return parseFloat(
        String(price).replace("$", "")
    );

}


// ======================================================
// DRAW CART PRODUCTS
// ======================================================

function drawCartProducts(products) {

    if (!Allproducts) return;

    let uniqueProducts = [];

    products.forEach(function (item) {

        let existingProduct = uniqueProducts.find(function (product) {

            return product.id === item.id;

        });


        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            uniqueProducts.push({

                ...item,

                quantity: 1

            });

        }

    });


    let y = uniqueProducts.map(function (item) {

        let price = getPrice(item.Price);

        let productTotal =
            price * item.quantity;


        return `

            <div class="products-item">

                <img
                    class="products-item-img"
                    src="${item.imageUrl}"
                    alt=""
                >


                <div class="products-item-desc">

                    <h2>
                        ${item.title}
                    </h2>


                    <p class="category">
                        ${item.title2 || ""}
                    </p>


                    <p class="price">
                        Price: $${productTotal}
                    </p>


                    <div class="quantity">

                        <button
                            onclick="minus(${item.id}, event)"
                        >
                            -
                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            onclick="plus(${item.id}, event)"
                        >
                            +
                        </button>

                    </div>

                </div>


                <div class="poducts-item-action">

                    <button
                        class="remove-btn"
                        onclick="removeformcart(${item.id}, event)"
                    >
                        Remove from Cart
                    </button>

                </div>

            </div>

        `;

    });


    Allproducts.innerHTML = y.join("");


    // ======================================================
    // TOTAL PRICE
    // ======================================================

    let total = 0;


    uniqueProducts.forEach(function (item) {

        let price = getPrice(item.Price);

        total += price * item.quantity;

    });


    let totalPrice =
        document.querySelector("#total-price");


    if (totalPrice) {

        totalPrice.innerHTML =
            `Total Price: $${total.toFixed(2)}`;

        totalPrice.style.width = "100%";

        totalPrice.style.textAlign = "center";

        totalPrice.style.fontSize = "28px";

        totalPrice.style.fontWeight = "bold";

        totalPrice.style.marginTop = "25px";

        totalPrice.style.marginBottom = "20px";

        totalPrice.style.paddingBottom = "20px";

        totalPrice.style.borderBottom =
            "1px solid #ddd";

    }


    // ======================================================
    // PRODUCTS CONTAINER
    // ======================================================

    Allproducts.style.width = "100%";

    Allproducts.style.display = "flex";

    Allproducts.style.flexDirection = "row";

    Allproducts.style.flexWrap = "wrap";

    Allproducts.style.alignItems = "flex-start";

    Allproducts.style.gap = "20px";

    Allproducts.style.padding = "45px 40px";

    Allproducts.style.boxSizing = "border-box";


    // ======================================================
    // PRODUCT CARD
    // ======================================================

    let cards =
        document.querySelectorAll(".products-item");


    cards.forEach(function (card) {

        card.style.width = "500px";

        card.style.height = "195px";

        card.style.display = "flex";

        card.style.alignItems = "center";

        card.style.position = "relative";

        card.style.boxSizing = "border-box";

        card.style.padding = "12px";

        card.style.marginBottom = "15px";

        card.style.border =
            "2px solid transparent";

        card.style.borderRadius = "3%";

        card.style.backgroundColor = "#fff";

        card.style.transition = "0.3s";


        card.addEventListener(
            "mouseenter",
            function () {

                card.style.border =
                    "2px solid red";

                card.style.transform =
                    "scale(1.02)";

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.style.border =
                    "2px solid transparent";

                card.style.transform =
                    "scale(1)";

            }
        );

    });


    // ======================================================
    // IMAGE
    // ======================================================

    let images =
        document.querySelectorAll(
            ".products-item-img"
        );


    images.forEach(function (img) {

        img.style.width = "100px";

        img.style.height = "100px";

        img.style.objectFit = "cover";

        img.style.borderRadius = "10px";

        img.style.marginRight = "20px";

    });


    // ======================================================
    // DESCRIPTION
    // ======================================================

    let descriptions =
        document.querySelectorAll(
            ".products-item-desc"
        );


    descriptions.forEach(function (desc) {

        desc.style.width = "200px";

    });


    // ======================================================
    // TITLE
    // ======================================================

    let titles =
        document.querySelectorAll(
            ".products-item-desc h2"
        );


    titles.forEach(function (title) {

        title.style.fontSize = "20px";

        title.style.margin =
            "0 0 12px 0";

        title.style.color = "#111";

        title.style.fontWeight = "500";

    });


    // ======================================================
    // CATEGORY
    // ======================================================

    let categories =
        document.querySelectorAll(".category");


    categories.forEach(function (category) {

        category.style.fontSize = "15px";

        category.style.color = "#003b70";

        category.style.margin =
            "0 0 15px 0";

    });


    // ======================================================
    // PRICE
    // ======================================================

    let prices =
        document.querySelectorAll(".price");


    prices.forEach(function (price) {

        price.style.fontSize = "15px";

        price.style.color = "#003b70";

        price.style.margin =
            "0 0 15px 0";

    });


    // ======================================================
    // ACTION
    // ======================================================

    let actions =
        document.querySelectorAll(
            ".poducts-item-action"
        );


    actions.forEach(function (action) {

        action.style.marginLeft = "auto";

        action.style.display = "flex";

        action.style.alignItems = "center";

    });


    // ======================================================
    // REMOVE BUTTON
    // ======================================================

    let removeButtons =
        document.querySelectorAll(
            ".remove-btn"
        );


    removeButtons.forEach(function (button) {

        button.style.backgroundColor =
            "#dc3545";

        button.style.color = "#fff";

        button.style.border = "none";

        button.style.borderRadius = "4px";

        button.style.padding =
            "11px 14px";

        button.style.fontSize = "14px";

        button.style.cursor = "pointer";

        button.style.whiteSpace = "nowrap";

    });


    // ======================================================
    // QUANTITY
    // ======================================================

    let quantities =
        document.querySelectorAll(".quantity");


    quantities.forEach(function (quantity) {

        quantity.style.display = "flex";

        quantity.style.alignItems = "center";

        quantity.style.gap = "8px";

        quantity.style.marginTop = "10px";

    });


    // ======================================================
    // QUANTITY BUTTONS
    // ======================================================

    let quantityButtons =
        document.querySelectorAll(
            ".quantity button"
        );


    quantityButtons.forEach(function (button) {

        button.style.width = "28px";

        button.style.height = "30px";

        button.style.padding = "0";

        button.style.fontSize = "18px";

        button.style.color = "#455a64";

        button.style.backgroundColor = "#fff";

        button.style.border =
            "1px solid #78909c";

        button.style.borderRadius = "4px";

        button.style.cursor = "pointer";

    });


    // ======================================================
    // QUANTITY NUMBER
    // ======================================================

    let numbers =
        document.querySelectorAll(
            ".quantity span"
        );


    numbers.forEach(function (number) {

        number.style.fontSize = "16px";

        number.style.minWidth = "15px";

        number.style.textAlign = "center";

    });

}


// ======================================================
// PLUS
// ======================================================

function plus(id, event) {

    event.stopPropagation();


    let product =
        products.find(function (item) {

            return item.id === id;

        });


    if (!product) return;


    products.push({

        ...product

    });


    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(products)
    );


    drawCartProducts(products);

    updateTopCart();

}


// ======================================================
// MINUS
// ======================================================

function minus(id, event) {

    event.stopPropagation();


    let index =
        products.findIndex(function (item) {

            return item.id === id;

        });


    if (index !== -1) {

        products.splice(index, 1);

    }


    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(products)
    );


    drawCartProducts(products);

    updateTopCart();

}


// ======================================================
// REMOVE
// ======================================================

function removeformcart(id, event) {

    event.stopPropagation();


    products =
        products.filter(function (item) {

            return item.id !== id;

        });


    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(products)
    );


    drawCartProducts(products);

    updateTopCart();

}


// ======================================================
// TOP CART ELEMENTS
// ======================================================

let shoppingcartIcon =
    document.querySelector(".shopping-cart");


let cartsproducts =
    document.querySelector(".carts-products");


let badge =
    document.querySelector(".badge");


// ======================================================
// UPDATE TOP CART
// ======================================================

function updateTopCart() {

    let addedItem =
        localStorage.getItem("productsInCrat")

            ? JSON.parse(
                localStorage.getItem(
                    "productsInCrat"
                )
            )

            : [];


    // ==================================================
    // BADGE
    // ==================================================

    if (badge) {

        if (addedItem.length > 0) {

            badge.style.display =
                "inline-block";

            badge.innerHTML =
                addedItem.length;

        } else {

            badge.style.display =
                "none";

        }

    }


    // ==================================================
    // CREATE CART CONTENT
    // ==================================================

    if (!cartsproducts) return;


    cartsproducts.innerHTML = `

        <div class="top-cart-content"></div>


        <a
            href="cartproducts.html"
            class="view-all-products"
        >
            View All Products
        </a>

    `;


    let cartprounductsdiv =
        cartsproducts.querySelector(
            ".top-cart-content"
        );


    // ==================================================
    // GROUP PRODUCTS
    // ==================================================

    let uniqueTopProducts = [];


    addedItem.forEach(function (item) {

        let existing =
            uniqueTopProducts.find(
                function (product) {

                    return product.id === item.id;

                }
            );


        if (existing) {

            existing.quantity++;

        } else {

            uniqueTopProducts.push({

                ...item,

                quantity: 1

            });

        }

    });


    // ==================================================
    // DRAW TOP PRODUCTS
    // ==================================================

    uniqueTopProducts.forEach(function (item) {

        let price =
            getPrice(item.Price);


        let totalPrice =
            price * item.quantity;


        cartprounductsdiv.innerHTML += `

            <div class="top-cart-product">

                <div class="top-cart-info">

                    <h3>
                        ${item.title}
                    </h3>


                    <div class="top-cart-quantity">

                        <button
                            onclick="minusTopCart(${item.id}, event)"
                        >
                            -
                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            onclick="plusTopCart(${item.id}, event)"
                        >
                            +
                        </button>

                    </div>

                </div>


                <div class="top-cart-price">

                    <span>
                        Price:
                    </span>

                    <span>
                        $${totalPrice}
                    </span>

                </div>

            </div>

        `;

    });


    // ==================================================
    // TOP CART PRODUCT STYLE
    // ==================================================

    let topProducts =
        cartsproducts.querySelectorAll(
            ".top-cart-product"
        );


    topProducts.forEach(function (product) {

        product.style.width = "100%";

        product.style.height = "105px";

        product.style.display = "flex";

        product.style.justifyContent =
            "space-between";

        product.style.alignItems = "flex-start";

        product.style.backgroundColor =
            "#eef1f2";

        product.style.margin = "0";

        product.style.padding =
            "10px 8px";

        product.style.border =
            "1px solid #d5d5d5";

        product.style.borderRadius =
            "8px";

        product.style.boxSizing =
            "border-box";

    });


    // ==================================================
    // TOP INFO
    // ==================================================

    let topInfo =
        cartsproducts.querySelectorAll(
            ".top-cart-info"
        );


    topInfo.forEach(function (info) {

        info.style.width = "80px";

        info.style.flexShrink = "0";

    });


    // ==================================================
    // TOP TITLE
    // ==================================================

    let topTitles =
        cartsproducts.querySelectorAll(
            ".top-cart-info h3"
        );


    topTitles.forEach(function (title) {

        title.style.margin =
            "0 0 8px 0";

        title.style.padding = "0";

        title.style.fontSize = "16px";

        title.style.fontWeight = "500";

        title.style.lineHeight = "18px";

        title.style.color = "#111";

        title.style.wordBreak = "normal";

    });


    // ==================================================
    // TOP PRICE
    // ==================================================

    let topPrices =
        cartsproducts.querySelectorAll(
            ".top-cart-price"
        );


    topPrices.forEach(function (price) {

        price.style.display = "flex";

        price.style.flexDirection =
            "column";

        price.style.fontSize = "15px";

        price.style.lineHeight = "20px";

        price.style.minWidth = "60px";

        price.style.color = "#111";

        price.style.marginLeft = "4px";

    });


    // ==================================================
    // TOP QUANTITY
    // ==================================================

    let topQuantities =
        cartsproducts.querySelectorAll(
            ".top-cart-quantity"
        );


    topQuantities.forEach(function (quantity) {

        quantity.style.display = "flex";

        quantity.style.alignItems = "center";

        quantity.style.gap = "8px";

        quantity.style.margin = "0";

    });


    // ==================================================
    // TOP + / -
    // ==================================================

    let topButtons =
        cartsproducts.querySelectorAll(
            ".top-cart-quantity button"
        );


    topButtons.forEach(function (button) {

        button.style.width = "24px";

        button.style.height = "30px";

        button.style.padding = "0";

        button.style.fontSize = "17px";

        button.style.color = "#455a64";

        button.style.backgroundColor = "#fff";

        button.style.border =
            "1px solid #78909c";

        button.style.borderRadius = "4px";

        button.style.cursor = "pointer";

        button.style.flexShrink = "0";

    });


    // ==================================================
    // TOP NUMBER
    // ==================================================

    let topNumbers =
        cartsproducts.querySelectorAll(
            ".top-cart-quantity span"
        );


    topNumbers.forEach(function (number) {

        number.style.fontSize = "16px";

        number.style.minWidth = "10px";

        number.style.textAlign = "center";

    });


    // ==================================================
    // VIEW ALL PRODUCTS
    // ==================================================

    let viewAll =
        cartsproducts.querySelector(
            ".view-all-products"
        );


    viewAll.style.display = "flex";

    viewAll.style.width = "100%";

    viewAll.style.height = "57px";

    viewAll.style.alignItems =
        "center";

    viewAll.style.justifyContent =
        "center";

    viewAll.style.boxSizing =
        "border-box";

    viewAll.style.backgroundColor =
        "#fff";

    viewAll.style.color =
        "#003b70";

    viewAll.style.textDecoration =
        "none";

    viewAll.style.fontSize =
        "15px";

    viewAll.style.fontWeight =
        "400";

    viewAll.style.borderTop =
        "1px solid #ddd";

    viewAll.style.cursor =
        "pointer";

    viewAll.style.transition =
        "0.2s";


    viewAll.addEventListener(
        "mouseenter",
        function () {

            viewAll.style.backgroundColor =
                "#f5f5f5";

        }
    );


    viewAll.addEventListener(
        "mouseleave",
        function () {

            viewAll.style.backgroundColor =
                "#fff";

        }
    );

}


// ======================================================
// TOP CART PLUS
// ======================================================

function plusTopCart(id, event) {

    event.stopPropagation();


    let product =
        products.find(function (item) {

            return item.id === id;

        });


    if (!product) return;


    products.push({

        ...product

    });


    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(products)
    );


    drawCartProducts(products);

    updateTopCart();

}


// ======================================================
// TOP CART MINUS
// ======================================================

function minusTopCart(id, event) {

    event.stopPropagation();


    let index =
        products.findIndex(function (item) {

            return item.id === id;

        });


    if (index !== -1) {

        products.splice(index, 1);

    }


    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(products)
    );


    drawCartProducts(products);

    updateTopCart();

}


// ======================================================
// SHOPPING CART ICON STYLE
// ======================================================

if (shoppingcartIcon) {

    shoppingcartIcon.style.position =
        "relative";

    shoppingcartIcon.style.cursor =
        "pointer";

    shoppingcartIcon.style.display =
        "flex";

    shoppingcartIcon.style.alignItems =
        "center";

    shoppingcartIcon.style.justifyContent =
        "flex-start";

    shoppingcartIcon.style.gap =
        "4px";

    shoppingcartIcon.style.width =
        "45px";

    shoppingcartIcon.style.height =
        "35px";

    shoppingcartIcon.style.border =
        "none";

    shoppingcartIcon.style.outline =
        "none";

    shoppingcartIcon.style.background =
        "transparent";

    shoppingcartIcon.style.padding =
        "0";

    shoppingcartIcon.style.margin =
        "0";

    shoppingcartIcon.style.boxSizing =
        "border-box";


    let cartIcon =
        shoppingcartIcon.querySelector("i");


    if (cartIcon) {

        cartIcon.style.fontSize =
            "18px";

        cartIcon.style.color =
            "#007bff";

        cartIcon.style.margin =
            "0";

        cartIcon.style.padding =
            "0";

        cartIcon.style.lineHeight =
            "1";

    }


    shoppingcartIcon.addEventListener(
        "mouseenter",
        function () {

            if (cartIcon) {

                cartIcon.style.color =
                    "#0056b3";

            }

        }
    );


    shoppingcartIcon.addEventListener(
        "mouseleave",
        function () {

            if (cartIcon) {

                cartIcon.style.color =
                    "#007bff";

            }

        }
    );

}


// ======================================================
// BADGE STYLE
// ======================================================

if (badge) {

    badge.style.position =
        "static";

    badge.style.display =
        "inline-block";

    badge.style.fontSize =
        "15px";

    badge.style.fontWeight =
        "400";

    badge.style.color =
        "#007bff";

    badge.style.background =
        "transparent";

    badge.style.minWidth =
        "auto";

    badge.style.width =
        "auto";

    badge.style.height =
        "auto";

    badge.style.margin =
        "0";

    badge.style.padding =
        "0";

    badge.style.lineHeight =
        "1";

    badge.style.textAlign =
        "center";

}


// ======================================================
// TOP CART BOX STYLE
// ======================================================

if (cartsproducts) {

    cartsproducts.style.position =
        "absolute";

    cartsproducts.style.top =
        "40px";

    cartsproducts.style.right =
        "-18px";

    cartsproducts.style.width =
        "172px";

    cartsproducts.style.backgroundColor =
        "#fff";

    cartsproducts.style.border =
        "1px solid #ddd";

    cartsproducts.style.borderRadius =
        "5px";

    cartsproducts.style.zIndex =
        "9999";

    cartsproducts.style.overflow =
        "hidden";

    cartsproducts.style.boxSizing =
        "border-box";

    cartsproducts.style.boxShadow =
        "0 2px 5px rgba(0,0,0,0.08)";

}


// ======================================================
// OPEN / CLOSE CART
// ======================================================

if (
    shoppingcartIcon &&
    cartsproducts
) {

    shoppingcartIcon.addEventListener(
        "click",
        function (e) {

            e.stopPropagation();


            if (
                cartsproducts.style.display ===
                "block"
            ) {

                cartsproducts.style.display =
                    "none";

            } else {

                updateTopCart();

                cartsproducts.style.display =
                    "block";

            }

        }
    );


    cartsproducts.addEventListener(
        "click",
        function (e) {

            e.stopPropagation();

        }
    );

}


// ======================================================
// CLICK OUTSIDE
// ======================================================

document.addEventListener(
    "click",
    function (e) {

        if (
            cartsproducts &&
            shoppingcartIcon &&
            !cartsproducts.contains(e.target) &&
            !shoppingcartIcon.contains(e.target)
        ) {

            cartsproducts.style.display =
                "none";

        }

    }
);


// ======================================================
// FAVORITE ITEMS
// ======================================================

let favoriteItems =
    document.querySelector(
        ".favorite-items"
    );


if (!favoriteItems) {

    favoriteItems =
        document.createElement("div");

    favoriteItems.className =
        "favorite-items";

    document.body.appendChild(
        favoriteItems
    );

}


favoriteItems.innerHTML = `

    <h2>
        Favorite Items
    </h2>

    <div class="favorite-line"></div>

    <p>
        You have no favorite items.
    </p>

`;


favoriteItems.style.width =
    "100%";

favoriteItems.style.marginTop =
    "25px";

favoriteItems.style.textAlign =
    "center";


let favoriteTitle =
    favoriteItems.querySelector("h2");


favoriteTitle.style.fontSize =
    "28px";

favoriteTitle.style.margin =
    "20px 0 5px 0";


let favoriteLine =
    favoriteItems.querySelector(
        ".favorite-line"
    );


favoriteLine.style.width =
    "220px";

favoriteLine.style.height =
    "2px";

favoriteLine.style.backgroundColor =
    "red";

favoriteLine.style.margin =
    "0 auto";


let favoriteText =
    favoriteItems.querySelector("p");


favoriteText.style.textAlign =
    "left";

favoriteText.style.marginLeft =
    "130px";

favoriteText.style.marginTop =
    "25px";


// ======================================================
// START
// ======================================================

drawCartProducts(products);

updateTopCart();