
let links = document.querySelector("#links");
let userInfo = document.querySelector("#user-info");
let user = document.querySelector("#user");

let username = localStorage.getItem("username");

if (username) {

    if (links) {
        links.style.display = "none";
    }

    if (userInfo) {
        userInfo.style.display = "flex";
    }

    if (user) {
        user.innerHTML = username;
    }

} else {

    if (links) {
        links.style.display = "flex";
    }

    if (userInfo) {
        userInfo.style.display = "none";
    }
}

let logOutBtn = document.querySelector("#logout");

if (logOutBtn) {

    logOutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        localStorage.removeItem("username");
        localStorage.removeItem("email");
        localStorage.removeItem("password");

        window.location.href = "index.html";

    });

}

let Allproducts = document.querySelector(".products");

let products = [

    {
        id: 1,
        title: "Silver necklace",
        Price: "$150",
        title2: "Category: Necklace",
        imageUrl: "img/12 (6).jpg",
    },

    {
        id: 2,
        title: "Golden Watch",
        Price: "$400",
        title2: "Category: Watches",
        imageUrl: "img/10.jpg",
    },

    {
        id: 3,
        title: "Golden set bracelet",
        Price: "$300",
        title2: "Category: Rings",
        imageUrl: "img/90.jpg",
    },

    {
        id: 4,
        title: "Black Watch",
        Price: "$350",
        title2: "Category: Watches",
        imageUrl: "img/d.jpg",
    },

    {
        id: 5,
        title: "Silver necklace",
        Price: "$150",
        title2: "Category: Necklace",
        imageUrl: "img/07.jpg",
    },

    {
        id: 6,
        title: "Set Necklace",
        Price: "$500",
        title2: "Category: Necklace",
        imageUrl: "img/38df.jpg",
    }

];

let addedItem =
    localStorage.getItem("productsInCrat")
        ? JSON.parse(localStorage.getItem("productsInCrat"))
        : [];

let cartsProducts =
    document.querySelector(".carts-products");

let shoppingcartIcon =
    document.querySelector(".shopping-cart");

let badge =
    document.querySelector(".badge");

function isProductInCart(id) {

    return addedItem.some(function (item) {

        return item.id === id;

    });

}

function drawItems(items = products) {

    if (!Allproducts) return;

    let y = items.map(function (item) {

        let productInCart =
            isProductInCart(item.id);

        let buttonText =
            productInCart
                ? "Remove From Cart"
                : "Add to cart";

        let buttonClass =
            productInCart
                ? "Remove-from-cart"
                : "Add-to-cart";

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

                    <p>
                        Price: ${item.Price}
                    </p>

                    <p>
                        ${item.title2}
                    </p>

                </div>
                <div class="poducts-item-action">

                    <i
                        class="fa-regular fa-heart fav"
                    ></i>

                    <button
                        class="${buttonClass}"
                        onclick="cartButton(${item.id}, event)"
                    >
                        ${buttonText}
                    </button>

                </div>

            </div>

        `;

    });

    Allproducts.innerHTML =
        y.join("");

    let actions =
        document.querySelectorAll(
            ".poducts-item-action"
        );

    actions.forEach(function (action) {

        action.style.display =
            "flex";

        action.style.flexDirection =
            "row";

        action.style.alignItems =
            "center";
        action.style.justifyContent =
            "center";
        action.style.gap =
            "15px";

        action.style.flexWrap =
            "nowrap";

        action.style.width =
            "100%";

        action.style.height =
            "40px";
        action.style.marginTop =
            "20px";

        action.style.boxSizing =
            "border-box";

    });

    let cartButtons =
        document.querySelectorAll(
            ".Add-to-cart, .Remove-from-cart"
        );

    cartButtons.forEach(function (button) {

        button.style.width =
            "200px";

        button.style.minWidth =
            "200px";

        button.style.maxWidth =
            "120px";

        button.style.height =
            "40px";

        button.style.border =
            "none";

        button.style.padding =
            "10px 15px";

        button.style.borderRadius =
            "5px";

        button.style.cursor =
            "pointer";

        button.style.fontSize =
            "14px";

        button.style.transition =
            "0.2s";

        button.style.margin =
            "0";

        button.style.flexShrink =
            "0";

        button.style.boxSizing =
            "border-box";

        button.style.display =
            "flex";

        button.style.alignItems =
            "center";

        button.style.justifyContent =
            "center";

        if (
            button.classList.contains(
                "Remove-from-cart"
            )
        ) {

            button.style.backgroundColor =
                "#dc3545";

            button.style.color =
                "#fff";

        }

        else {

            button.style.backgroundColor =
                "#007bff";

            button.style.color =
                "#fff";

        }

    });

    let heartIcons =
        document.querySelectorAll(
            ".poducts-item-action .fav"
        );

    heartIcons.forEach(function (icon) {

        icon.style.width =
            "20px";

        icon.style.minWidth =
            "20px";

        icon.style.maxWidth =
            "20px";

        icon.style.height =
            "20px";

        icon.style.display =
            "flex";

        icon.style.alignItems =
            "center";

        icon.style.justifyContent =
            "center";

        icon.style.flexShrink =
            "0";

        icon.style.cursor =
            "pointer";

        icon.style.fontSize =
            "18px";

        icon.style.margin =
            "0";

        icon.style.padding =
            "0";

        icon.style.lineHeight =
            "1";

    });

}

function cartButton(id, event) {

    event.stopPropagation();

    let username =
        localStorage.getItem("username");

    if (!username) {

        window.location.href =
            "login.html";

        return;

    }

    if (isProductInCart(id)) {

        removeFromCart(id);

    } else {

        addtocart(id);

    }

}

function addtocart(id) {

    let choosenitem =
        products.find(function (item) {

            return item.id === id;

        });

    if (!choosenitem) return;

    if (!isProductInCart(id)) {

        addedItem.push(
            choosenitem
        );

    }

    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(
            addedItem
        )
    );

    drawItems();

    drawCart();

}


function removeFromCart(id) {

    addedItem =
        addedItem.filter(function (item) {

            return item.id !== id;

        });

    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(
            addedItem
        )
    );

    drawItems();

    drawCart();

}



let searchInput =
    document.querySelector("#searchInput");

let searchBtn =
    document.querySelector("#searchBtn");

if (
    searchBtn &&
    searchInput
) {

    searchBtn.addEventListener(
        "click",
        function () {

            let searchValue =
                searchInput.value
                    .toLowerCase()
                    .trim();

            let result =
                products.filter(function (item) {

                    return item.title
                        .toLowerCase()
                        .includes(
                            searchValue
                        );

                });

            drawItems(result);

        }
    );

}

function getPrice(price) {

    return parseFloat(
        String(price).replace(
            "$",
            ""
        )
    );

}

function getCartItems() {

    let cartItems = [];

    addedItem.forEach(function (item) {

        let existingItem =
            cartItems.find(function (cartItem) {

                return cartItem.id ===
                    item.id;

            });

        if (existingItem) {

            existingItem.quantity++;

        } else {

            cartItems.push({

                ...item,

                quantity: 1

            });

        }

    });

    return cartItems;

}

function drawCart() {

    if (!cartsProducts) return;

    let cartItems =
        getCartItems();

    let cartHTML = "";

    if (
        cartItems.length === 0
    ) {

        cartHTML += `

            <p class="empty-cart">
                Cart is empty
            </p>

        `;

    }

    cartItems.forEach(function (item) {

        let price =
            getPrice(
                item.Price
            );

        let totalPrice =
            price *
            item.quantity;

        cartHTML += `

            <div class="cart-product">

                <div class="cart-product-info">

                    <h3>
                        ${item.title}
                    </h3>

                    <div
                        class="cart-product-quantity"
                    >

                        <button
                            onclick="
                                decreaseQuantity(
                                    ${item.id},
                                    event
                                )
                            "
                        >
                            -
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            onclick="
                                increaseQuantity(
                                    ${item.id},
                                    event
                                )
                            "
                        >
                            +
                        </button>

                    </div>

                </div>


                <div
                    class="cart-product-price"
                >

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

    cartHTML += `

        <a
            href="cartproducts.html"
            class="view-all-products"
        >
            View All Products
        </a>

    `;


    cartsProducts.innerHTML =
        cartHTML;

    cartsProducts.style.position =
        "absolute";

    cartsProducts.style.top =
        "40px";

    cartsProducts.style.right =
        "-18px";

    cartsProducts.style.width =
        "172px";

    cartsProducts.style.backgroundColor =
        "#fff";

    cartsProducts.style.border =
        "1px solid #ddd";

    cartsProducts.style.borderRadius =
        "5px";

    cartsProducts.style.zIndex =
        "9999";

    cartsProducts.style.overflow =
        "hidden";

    cartsProducts.style.boxSizing =
        "border-box";

    cartsProducts.style.boxShadow =
        "0 2px 5px rgba(0,0,0,0.08)";

    let cartProducts =
        document.querySelectorAll(
            ".cart-product"
        );

    cartProducts.forEach(
        function (product) {

            product.style.display =
                "flex";

            product.style.justifyContent =
                "space-between";

            product.style.alignItems =
                "flex-start";

            product.style.backgroundColor =
                "#eef1f2";

            product.style.margin =
                "8px 0";

            product.style.padding =
                "10px";

            product.style.border =
                "1px solid #d5d5d5";

            product.style.borderRadius =
                "6px";

            product.style.minHeight =
                "105px";

            product.style.boxSizing =
                "border-box";

        }
    );

    let cartInfo =
        document.querySelectorAll(
            ".cart-product-info"
        );

    cartInfo.forEach(
        function (info) {

            info.style.width =
                "80px";

        }
    );

    let titles =
        document.querySelectorAll(
            ".cart-product-info h3"
        );

    titles.forEach(
        function (title) {

            title.style.margin =
                "0 0 8px 0";

            title.style.fontSize =
                "16px";

            title.style.fontWeight =
                "500";

            title.style.lineHeight =
                "18px";

            title.style.color =
                "#111";

        }
    );


    let cartPrices =
        document.querySelectorAll(
            ".cart-product-price"
        );

    cartPrices.forEach(
        function (price) {

            price.style.display =
                "flex";

            price.style.flexDirection =
                "column";

            price.style.fontSize =
                "15px";

            price.style.lineHeight =
                "20px";

            price.style.minWidth =
                "55px";

            price.style.color =
                "#111";

        }
    );

    let quantities =
        document.querySelectorAll(
            ".cart-product-quantity"
        );

    quantities.forEach(
        function (quantity) {

            quantity.style.display =
                "flex";

            quantity.style.alignItems =
                "center";

            quantity.style.gap =
                "8px";

        }
    );

    let buttons =
        document.querySelectorAll(
            ".cart-product-quantity button"
        );

    buttons.forEach(
        function (button) {

            button.style.width =
                "24px";

            button.style.height =
                "30px";

            button.style.padding =
                "0";

            button.style.fontSize =
                "17px";

            button.style.color =
                "#455a64";

            button.style.backgroundColor =
                "#fff";

            button.style.border =
                "1px solid #78909c";

            button.style.borderRadius =
                "4px";

            button.style.cursor =
                "pointer";

        }
    );

    let numbers =
        document.querySelectorAll(
            ".cart-product-quantity span"
        );

    numbers.forEach(
        function (number) {

            number.style.fontSize =
                "16px";

            number.style.minWidth =
                "10px";

            number.style.textAlign =
                "center";

        }
    );

    let viewAll =
        document.querySelector(
            ".view-all-products"
        );

    if (viewAll) {

        viewAll.style.display =
            "block";

        viewAll.style.width =
            "100%";

        viewAll.style.textAlign =
            "center";

        viewAll.style.padding =
            "18px 0";

        viewAll.style.color =
            "#333";

        viewAll.style.fontSize =
            "16px";

        viewAll.style.textDecoration =
            "none";

        viewAll.style.borderTop =
            "1px solid #ddd";

        viewAll.style.backgroundColor =
            "#fff";

        viewAll.style.boxSizing =
            "border-box";

    }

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

}

function increaseQuantity(
    id,
    event
) {

    event.stopPropagation();

    let product =
        products.find(function (item) {

            return item.id === id;

        });

    if (!product) return;

    addedItem.push(
        product
    );

    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(
            addedItem
        )
    );

    drawCart();

}

function decreaseQuantity(
    id,
    event
) {

    event.stopPropagation();

    let index =
        addedItem.findIndex(
            function (item) {

                return item.id === id;

            }
        );

    if (index !== -1) {

        addedItem.splice(
            index,
            1
        );

    }

    localStorage.setItem(
        "productsInCrat",
        JSON.stringify(
            addedItem
        )
    );

    drawCart();

    if (
        !isProductInCart(id)
    ) {

        drawItems();

    }

}

if (
    shoppingcartIcon &&
    cartsProducts
) {

    shoppingcartIcon.addEventListener(
        "click",
        function (e) {

            e.stopPropagation();

            if (
                cartsProducts.style.display ===
                "block"
            ) {

                cartsProducts.style.display =
                    "none";

            } else {

                cartsProducts.style.display =
                    "block";

            }

        }
    );

}

if (cartsProducts) {

    cartsProducts.addEventListener(
        "click",
        function (e) {

            e.stopPropagation();

        }
    );

}

document.addEventListener(
    "click",
    function (e) {

        if (
            shoppingcartIcon &&
            cartsProducts &&
            !shoppingcartIcon.contains(
                e.target
            )
        ) {

            cartsProducts.style.display =
                "none";

        }

    }
);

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

    shoppingcartIcon.style.backgroundColor =
        "transparent";

    shoppingcartIcon.style.padding =
        "0";

    shoppingcartIcon.style.margin =
        "0";

}

let cartIcon =
    shoppingcartIcon
        ? shoppingcartIcon.querySelector("i")
        : null;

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

    badge.style.backgroundColor =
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

}

if (cartsProducts) {

    cartsProducts.style.display =
        "none";

}

drawItems();

drawCart();