// ၁။ Product Data (Backend ကနေ ရလာတဲ့ ဒေတာပုံစံ)
const productsData = [
    { id: 1, name: "Female_T-Shirt", price: "$30.00", img: "image/Female_T-Shirt.webp" },
    { id: 2, name: "Men Hoody", price: "$120.00", img: "image/M_Hoody.webp" },
    { id: 3, name: "Men Polo", price: "$55.00", img: "image/M_Polo.webp" },
    { id: 4, name: "Men Jacket", price: "$20.00", img: "image/Men_Jacket.webp" },
    { id: 5, name: "Men_LongPants", price: "$75.00", img: "image/Men_LongPants.webp" },
    { id: 6, name: "Men_Tshirt", price: "$90.00", img: "image/Men_Tshirt.webp" },
    { id: 7, name: "Women_Jacket", price: "$120.00", img: "image/Women_Jacket.webp" },
    { id: 8, name: "Women_LongPants", price: "$80.00", img: "image/Women_LongPants.webp" },
    { id: 9, name: "Signature Hoodie", price: "$75.00", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
];

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("navbarSearch");
const searchStatus = document.getElementById("searchStatus");

// ၂။ Function to Render Products to HTML
function renderProducts(products) {
    productContainer.innerHTML = ""; // Container အဟောင်းရှင်းမယ်

    if(products.length === 0) {
        productContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <h5 class="fw-bold text-dark">No products found.</h5>
                <p class="text-muted">Try searching with a different keyword.</p>
            </div>
        `;
        return;
    }

    products.forEach(product => {
        productContainer.innerHTML += `
            <div class="col-12 col-sm-6 col-md-4 col-lg-4">
                <div class="product-card h-100">
                    <div class="product-img-box">
                        <img src="${product.img}" alt="${product.name}">
                    </div>
                    <div class="p-3 text-center border-top border-dark">
                        <h6 class="fw-bold text-uppercase mb-2">${product.name}</h6>
                        <p class="mb-0 fs-5 text-dark">${product.price}</p>
                    </div>
                </div>
            </div>
        `;
    });
}

// ၃။ Real-Time Search Logic (Navbar Search Bar)
searchInput.addEventListener("keyup", (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    const filteredProducts = productsData.filter(product => {
        return product.name.toLowerCase().includes(searchTerm);
    });
    
    renderProducts(filteredProducts);
    
    // Status text ပြသပေးခြင်း
    if(searchTerm !== "") {
        searchStatus.innerText = `Showing results for "${searchTerm}"`;
        // Scroll to products section smoothly if typing
        document.getElementById("featured").scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        searchStatus.innerText = "";
    }
});

// ၄။ Initialization & UI Handling
document.addEventListener("DOMContentLoaded", () => {
    // ပထမဆုံး Page စဖွင့်ချိန် ပစ္စည်းအားလုံးကို ပြထားမည်
    renderProducts(productsData);

    // Desktop ပေါ်တွင် Dropdown ကို Hover လုပ်ရုံဖြင့် ပွင့်စေရန်
    if (window.innerWidth > 992) {
        const dropdowns = document.querySelectorAll('.navbar .dropdown');
        dropdowns.forEach(dropdown => {
            dropdown.addEventListener('mouseenter', function() {
                this.querySelector('.dropdown-toggle').classList.add('show');
                this.querySelector('.dropdown-menu').classList.add('show');
            });
            dropdown.addEventListener('mouseleave', function() {
                this.querySelector('.dropdown-toggle').classList.remove('show');
                this.querySelector('.dropdown-menu').classList.remove('show');
            });
        });
    }

    // Mobile Responsive: Menu link နှိပ်လိုက်ပါက auto ပြန်ပိတ်ရန်
    const navLinks = document.querySelectorAll('.nav-item:not(.dropdown) .nav-link');
    const menuToggle = document.getElementById('navbarNav');
    const bsCollapse = new bootstrap.Collapse(menuToggle, { toggle: false });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                bsCollapse.hide();
            }
        });
    });
});