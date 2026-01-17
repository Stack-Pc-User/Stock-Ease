const LogOutButton = document.getElementById("logout-tab");

const SuccessLogout = document.getElementById("success-logout");
const DiscardLogout = document.getElementById("discard-logout");

const GetSearchProductInput = document.getElementById("searchProduct");

const UpdateProduct = document.getElementById("update_product");
const closeAddProductIcon = document.getElementById("closeAddProduct");

LogOutButton.addEventListener("click", () => {
    document.getElementById("log_out").showModal();
});

SuccessLogout.addEventListener("click", () => {
    location.href = "../../index.html";
});

DiscardLogout.addEventListener("click", () => {
    document.getElementById("log_out").close();
});

closeAddProductIcon.addEventListener("click", () => {
    UpdateProduct.close();
});

/* -------------------------------------------------------------------------- */
/*                               OnLoad Function                              */
/* -------------------------------------------------------------------------- */

const Reload = () => {
    RenderProductsList();
};

window.addEventListener("load", () => {
    Reload();
});

/* ----------------------- Adding New Products On List ---------------------- */

const RenderProductsList = () => {
    const tableBody = document.querySelector(".stock-table tbody");
    const ListStatus = document.getElementById("list-status");
    const products = JSON.parse(localStorage.getItem("products")) || [];

    const getStockStatus = (stock) => {
        if (stock > 10) {
            return { text: "In Stock", class: "in-stock" };
        } else if (stock > 0) {
            return { text: "Stock Soon", class: "low-stock" };
        } else {
            return { text: "Out of Stock", class: "out-stock" };
        }
    };
    ListStatus.style.display = "none";
    tableBody.innerHTML = products
        .map((product) => {
            const status = getStockStatus(product.stock);
            let margin = product.price - product.buyPrice;
            return `
            <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.stock}</td>
            <td>${product.addedAt}</td>
            <td>₹ ${Math.floor(margin)}</td>
            <td>
            <span class="status ${status.class}">
                ${status.text}
            </span>
            </td>
            </tr>
        `;
        })
        .join("");
};

/* ----------------------------- Search Product ----------------------------- */

const SearchProduct = (searchValue) => {
    const tableBody = document.querySelector(".stock-table tbody");
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const value = searchValue.toLowerCase();
    const result = products.filter((product) => {
        return (
            product.id.toString().includes(value) ||
            product.name.toLowerCase().includes(value) ||
            product.category.toLowerCase().includes(value)
        );
    });

    const getStockStatus = (stock) => {
        if (stock > 20) {
            return { text: "In Stock", class: "in-stock" };
        } else if (stock > 0) {
            return { text: "Stock Soon", class: "low-stock" };
        } else {
            return { text: "Out of Stock", class: "out-stock" };
        }
    };
    tableBody.innerHTML = result
        .map((product) => {
            const status = getStockStatus(product.stock);
            let margin = product.price - product.buyPrice;
            return `
            <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.stock}</td>
            <td>${product.addedAt}</td>
            <td>₹ ${Math.floor(margin)}</td>
            <td>
            <span class="status ${status.class}">
                ${status.text}
            </span>
            </td>
            </tr>
        `;
        })
        .join("");
};
GetSearchProductInput.addEventListener("input", (e) => {
    SearchProduct(e.target.value);
});

const updateProduct = () => {
    const Getname = document.getElementById("product-name");
    const Getcategory = document.getElementById("product-category");
    const GetBuyPrice = document.getElementById("product-buy-price");
    const Getprice = document.getElementById("product-price");
    const Getstock = document.getElementById("product-stock");
    const Getdescription = document.getElementById("product-desc");

    const name = Getname.value.trim();
    const category = Getcategory.value.trim();
    const price = Getprice.value.trim();
    const stock = Getstock.value.trim();
    const description = Getdescription.value.trim();
    const buyPrice = GetBuyPrice.value.trim();

    const products = JSON.parse(localStorage.getItem("products")) || [];

    products.map((a) => {
        console.log(a);
    });
};