// ========================================
// DATA
// ========================================

let products =
    JSON.parse(localStorage.getItem("products")) || [];

let shopName =
    localStorage.getItem("shopName") || "My Shop";


// ========================================
// SHOP NAME
// ========================================

document.getElementById("shopTitle").innerText =
    shopName;


// ========================================
// SIDEBAR
// ========================================

function showSection(section, element) {

    let links =
        document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.classList.remove("active");
    });

    element.classList.add("active");

    let target =
        document.getElementById(section);

    if (target) {

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
}


// ========================================
// DISPLAY PRODUCTS
// ========================================

function displayProducts(data = products) {

    let table =
        document.getElementById("productTable");

    table.innerHTML = "";

    if (data.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6">
                    📦 No products found
                </td>
            </tr>
        `;

        return;
    }


    data.forEach(function(product, index) {

        let total =
            product.price * product.quantity;

        table.innerHTML += `

            <tr>

                <td>
                    ${index + 1}
                </td>

                <td>
                    <strong>
                        ${product.name}
                    </strong>
                </td>

                <td>
                    Rs. ${product.price}
                </td>

                <td>
                    ${product.quantity}
                </td>

                <td>
                    <strong>
                        Rs. ${total}
                    </strong>
                </td>

                <td>

                    <button
                        class="edit-btn"
                        onclick="editProduct(${product.id})">

                        ✏ Edit

                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteProduct(${product.id})">

                        🗑 Delete

                    </button>

                </td>

            </tr>

        `;

    });

}


// ========================================
// RECENT SALES
// ========================================

function displayRecentSales() {

    let table =
        document.getElementById("salesTable");

    table.innerHTML = "";


    if (products.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="5">
                    🧾 No sales available
                </td>
            </tr>
        `;

        return;
    }


    let recent =
        [...products].reverse().slice(0, 8);


    recent.forEach(function(product, index) {

        let total =
            product.price * product.quantity;


        let date =
            product.date || "Today";


        table.innerHTML += `

            <tr>

                <td>
                    ${index + 1}
                </td>

                <td>

                    <div class="sale-product">

                        <div class="sale-product-icon">
                            
                        </div>

                        <strong>
                            ${product.name}
                        </strong>

                    </div>

                </td>

                <td>
                    ${product.quantity}
                </td>

                <td>

                    <span class="sale-amount">
                        Rs. ${total}
                    </span>

                </td>

                <td>

                    <span class="sale-date">
                        ${date}
                    </span>

                </td>

            </tr>

        `;

    });

}


// ========================================
// ADD PRODUCT
// ========================================

function addProduct() {

    let name =
        document.getElementById("productName")
        .value
        .trim();


    let price =
        Number(
            document.getElementById("productPrice")
            .value
        );


    let quantity =
        Number(
            document.getElementById("productQuantity")
            .value
        );


    if (
        name === "" ||
        price <= 0 ||
        quantity <= 0
    ) {

        showToast(
            "⚠ Please enter valid information"
        );

        return;
    }


    let product = {

        id: Date.now(),

        name: name,

        price: price,

        quantity: quantity,

        date: new Date().toLocaleDateString()

    };


    products.push(product);


    saveProducts();

    displayProducts();

    displayRecentSales();

    calculateSales();


    document.getElementById("productName").value = "";

    document.getElementById("productPrice").value = "";

    document.getElementById("productQuantity").value = "";


    showToast(
        "✅ Product added successfully"
    );

}


// ========================================
// DELETE
// ========================================

function deleteProduct(id) {

    let confirmDelete =
        confirm(
            "Are you sure you want to delete this product?"
        );


    if (!confirmDelete) {
        return;
    }


    products =
        products.filter(function(product) {
            return product.id !== id;
        });


    saveProducts();

    displayProducts();

    displayRecentSales();

    calculateSales();


    showToast(
        "🗑 Product deleted"
    );

}


// ========================================
// EDIT
// ========================================

function editProduct(id) {

    let product =
        products.find(function(product) {
            return product.id === id;
        });


    if (!product) {
        return;
    }


    let name =
        prompt(
            "Enter Product Name:",
            product.name
        );


    if (
        name === null ||
        name.trim() === ""
    ) {
        return;
    }


    let price =
        Number(
            prompt(
                "Enter Price:",
                product.price
            )
        );


    let quantity =
        Number(
            prompt(
                "Enter Quantity:",
                product.quantity
            )
        );


    if (
        price <= 0 ||
        quantity <= 0
    ) {

        showToast(
            "⚠ Invalid information"
        );

        return;
    }


    product.name =
        name.trim();

    product.price =
        price;

    product.quantity =
        quantity;


    saveProducts();

    displayProducts();

    displayRecentSales();

    calculateSales();


    showToast(
        "✏ Product updated"
    );

}


// ========================================
// CALCULATIONS
// ========================================

function calculateSales() {

    let totalProducts =
        products.length;


    let totalSale = 0;

    let totalUnits = 0;


    for (
        let i = 0;
        i < products.length;
        i++
    ) {

        totalSale +=
            products[i].price *
            products[i].quantity;


        totalUnits +=
            products[i].quantity;

    }


    let average = 0;


    if (products.length > 0) {

        average =
            totalSale / products.length;

    }


    let highest = 0;

    let lowest = 0;


    if (products.length > 0) {

        highest =
            products[0].price *
            products[0].quantity;

        lowest =
            highest;


        for (
            let i = 0;
            i < products.length;
            i++
        ) {

            let total =
                products[i].price *
                products[i].quantity;


            if (total > highest) {
                highest = total;
            }


            if (total < lowest) {
                lowest = total;
            }

        }

    }


    // DASHBOARD

    document.getElementById("totalProducts")
        .innerText = totalProducts;


    document.getElementById("totalSale")
        .innerText = "Rs. " + totalSale;


    document.getElementById("average")
        .innerText =
        "Rs. " + average.toFixed(2);


    document.getElementById("highest")
        .innerText = "Rs. " + highest;


    // QUICK SUMMARY

    document.getElementById("highest2")
        .innerText = "Rs. " + highest;


    document.getElementById("lowest")
        .innerText = "Rs. " + lowest;


    document.getElementById("totalUnits")
        .innerText = totalUnits;


    document.getElementById("inventoryItems")
        .innerText = totalProducts;


    // ANALYTICS

    document.getElementById("analyticsRevenue")
        .innerText = "Rs. " + totalSale;


    document.getElementById("analyticsProducts")
        .innerText = totalProducts;


    document.getElementById("analyticsUnits")
        .innerText = totalUnits;


    document.getElementById("analyticsHighest")
        .innerText = "Rs. " + highest;


    // PERFORMANCE

    let performance = 0;


    if (totalSale > 0) {

        performance =
            Math.min(
                100,
                (totalSale / 100000) * 100
            );

    }


    document.getElementById("performanceFill")
        .style.width =
        performance + "%";


    if (totalSale === 0) {

        document.getElementById("performanceText")
            .innerText =
            "Add products to see your performance.";

    }

    else {

        document.getElementById("performanceText")
            .innerText =
            "Your current sales performance is " +
            Math.round(performance) +
            "% of the Rs. 100,000 target.";

    }

}


// ========================================
// SEARCH
// ========================================

function searchProduct() {

    let value =
        document.getElementById("search")
        .value
        .toLowerCase()
        .trim();


    let result =
        products.filter(function(product) {

            return product.name
                .toLowerCase()
                .includes(value);

        });


    displayProducts(result);

}


// ========================================
// SAVE
// ========================================

function saveProducts() {

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

}


// ========================================
// SHOP SETTINGS
// ========================================

function openShopModal() {

    document.getElementById("shopModal")
        .classList.add("show");


    document.getElementById("shopName")
        .value = shopName;

}


function closeShopModal() {

    document.getElementById("shopModal")
        .classList.remove("show");

}


function saveShopName() {

    let name =
        document.getElementById("shopName")
        .value
        .trim();


    if (name === "") {

        showToast(
            "⚠ Enter shop name"
        );

        return;
    }


    shopName = name;


    localStorage.setItem(
        "shopName",
        shopName
    );


    document.getElementById("shopTitle")
        .innerText = shopName;


    closeShopModal();


    showToast(
        "🏪 Shop name updated"
    );

}


// ========================================
// CLEAR ALL
// ========================================

function clearAllProducts() {

    if (products.length === 0) {

        showToast(
            "📦 No products to delete"
        );

        return;
    }


    let confirmClear =
        confirm(
            "Delete ALL products?"
        );


    if (!confirmClear) {
        return;
    }


    products = [];


    saveProducts();

    displayProducts();

    displayRecentSales();

    calculateSales();


    showToast(
        "🧹 All products cleared"
    );

}


// ========================================
// DARK MODE
// ========================================

function toggleTheme() {

    document.body
        .classList
        .toggle("dark");


    let dark =
        document.body
        .classList
        .contains("dark");


    localStorage.setItem(
        "darkMode",
        dark
    );


    document.getElementById("themeBtn")
        .innerText =
        dark ? "☀️" : "🌙";

}


// ========================================
// TOAST
// ========================================

function showToast(message) {

    let toast =
        document.getElementById("toast");


    toast.innerText = message;


    toast.classList.add("show");


    setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


// ========================================
// ENTER KEY
// ========================================

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key !== "Enter") {
            return;
        }


        let active =
            document.activeElement;


        if (
            active.id === "productName" ||
            active.id === "productPrice" ||
            active.id === "productQuantity"
        ) {

            addProduct();

        }

    }
);


// ========================================
// LOAD DARK MODE
// ========================================

if (
    localStorage.getItem("darkMode")
    === "true"
) {

    document.body
        .classList
        .add("dark");


    document.getElementById("themeBtn")
        .innerText = "☀️";

}


// ========================================
// INITIAL LOAD
// ========================================

displayProducts();

displayRecentSales();

calculateSales();