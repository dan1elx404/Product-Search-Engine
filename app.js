import { products } from "./products.js";

const productGrid = document.querySelector(".product-grid");
const searchInput = document.querySelector("#product-search");
const sortSelect = document.querySelector("#product-sort");
const noResults = document.querySelector("#no-results");
const totalProduct = document.querySelector("#total-product");
const averagePrice = document.querySelector("#average-price");
const availableStock = document.querySelector("#available-stock");
const highRate = document.querySelector("#highest-rate")

function renderBoard(){
//total product rendering
    totalProduct.textContent=`Total products:${products.length}`;
//average price rendering
    const sumPrice =products.reduce(function(total, product){ 
        return total + product.price}, 0);
    const averge =sumPrice/products.length;
    averagePrice.textContent=`Average price:$${averge}`;
//available stocks rendering    
    const sumStock = products.reduce((total,stock)=>total + stock.stock,0);
    availableStock.textContent=`Available Stocks:${sumStock}`
//highest rte rendering
    let highestRate = 0;

    for (const product of products) {
        if (product.rating > highestRate) {
            highestRate = product.rating;
        }
    }

    highRate.textContent =`Highest rating: ${highestRate.toFixed(1)}`;
    }

renderBoard()

//html rendering implementation
function renderProducts(productsToRender) {
    productGrid.innerHTML = productsToRender.map((product) => {
        const stockLabel = product.stock > 0
            ? `${product.stock} available`
            : "Out of stock";
        const stockClass = product.stock > 0 ? "" : "out-of-stock";
        

        return `
            <div class="product-card">
                <p class="product-category">${product.category}</p>
                <h2 class="product-name">${product.name}</h2>
                <p class="product-rating">★ ${product.rating.toFixed(1)} rating</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price}</span>
                    <span class="product-stock ${stockClass}">${stockLabel}</span>
                </div>
            </div>
        `;
    }).join("");
//the join help us to eliminate the comma from the map() method
//optional 
/* 
optional we could just create array variable to hold the return fron map and itterate 
the array into our innerhtml using forEach()
*/
   
    noResults.hidden = productsToRender.length > 0;
}


function updateProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const matchingProducts = products.filter((product) => {
        const name = product.name.toLowerCase();
        const category = product.category.toLowerCase();

        return name.includes(query) || category.includes(query);
    });

    const sortComparators = {
        "price-asc": (a, b) => a.price - b.price,
        "price-desc": (a, b) => b.price - a.price,
        "rating-desc": (a, b) => b.rating - a.rating,
        "name-asc": (a, b) => a.name.localeCompare(b.name)
    };
    const comparator = sortComparators[sortSelect.value];
    const productsToRender = comparator
        ? matchingProducts.slice().sort(comparator)
        : matchingProducts;

    renderProducts(productsToRender);
}

searchInput.addEventListener("input", updateProducts);
sortSelect.addEventListener("change", updateProducts);

updateProducts();
