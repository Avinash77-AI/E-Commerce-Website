// Show and hide pages
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    document.getElementById(page).classList.remove('hidden');
}

// ---------------------- Registration -----------------------
document.getElementById("registerForm").onsubmit = function (e) {
    e.preventDefault();
    
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPassword").value;

    if (pass.length < 6) {
        document.getElementById("regMsg").innerHTML = "Password must be 6+ characters";
        return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPass", pass);

    document.getElementById("regMsg").innerHTML = "Registration Successful!";
};

// ---------------------- Login -----------------------
document.getElementById("loginForm").onsubmit = function (e) {
    e.preventDefault();

    let email = document.getElementById("logEmail").value;
    let pass = document.getElementById("logPassword").value;

    if (email === localStorage.getItem("userEmail") &&
        pass === localStorage.getItem("userPass")) {
        document.getElementById("logMsg").innerHTML = "Login Successful!";
        showPage("products");
    } else {
        document.getElementById("logMsg").innerHTML = "Invalid Credentials!";
    }
};

// ---------------------- Orders -----------------------
function addOrder(item) {
    let orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push(item);
    localStorage.setItem("orders", JSON.stringify(orders));
    alert("Order Placed!");
}

function loadOrders() {
    let orders = JSON.parse(localStorage.getItem("orders") || "[]");
    document.getElementById("orderList").innerHTML =
        orders.map(o => `<li>${o}</li>`).join("");
}

// ---------------------- Wishlist -----------------------
function addWishlist(item) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    wishlist.push(item);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert("Added to Wishlist!");
}

function loadWishlist() {
    let wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    document.getElementById("wishlistList").innerHTML =
        wishlist.map(w => `<li>${w}</li>`).join("");
}

// ---------------------- Reviews -----------------------
function addReview() {
    let text = document.getElementById("reviewText").value;
    if (text.trim() === "") return;

    let reviews = JSON.parse(localStorage.getItem("reviews") || "[]");
    reviews.push(text);
    localStorage.setItem("reviews", JSON.stringify(reviews));

    loadReviews();
    document.getElementById("reviewText").value = "";
}

function loadReviews() {
    let reviews = JSON.parse(localStorage.getItem("reviews") || "[]");
    document.getElementById("reviewList").innerHTML =
        reviews.map(r => `<li>${r}</li>`).join("");
}

// ---------------------- Customer Care -----------------------
function sendMessage() {
    let msg = document.getElementById("msgText").value;
    if (msg.trim() === "") return;

    document.getElementById("msgStatus").innerHTML = "Message Sent Successfully!";
    document.getElementById("msgText").value = "";
}

// Load dynamic sections when pages open
showPage('home');
loadOrders();
loadWishlist();
loadReviews();
