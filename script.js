
let stocks = [];
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
let selectedCompare = [];


fetch("nse_stocks.json")
    .then(res => res.json())
    .then(data => {
        
        stocks = data.map(stock => ({
            ...stock,
            pe: Math.floor(Math.random() * 50) + 5,
            marketCap: Math.floor(Math.random() * 5000) + 500
        }));

        renderTable(stocks.slice(0, 50));
    });



const searchInput = document.getElementById("searchInput");


const dropdown = document.createElement("div");
dropdown.classList.add("autocomplete-box");
searchInput.parentNode.appendChild(dropdown);

searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    dropdown.innerHTML = "";

    if (!query) return;

    const filtered = stocks.filter(stock =>
        stock.symbol.toLowerCase().includes(query) ||
        stock.name.toLowerCase().includes(query)
    ).slice(0, 10);

    filtered.forEach(stock => {
        const item = document.createElement("div");
        item.innerText = `${stock.symbol} - ${stock.name}`;

        item.onclick = () => {
            searchInput.value = stock.symbol;
            dropdown.innerHTML = "";
            searchStock(stock.symbol);
        };

        dropdown.appendChild(item);
    });
});



function searchStock(query) {
    query = query.trim().toUpperCase();

   
    const stock = stocks.find(s => s.symbol === query);

    if (!stock) {
        document.getElementById("stockTitle").innerText = "Stock not found";
        document.getElementById("chartContainer").innerHTML = "";
        document.getElementById("stockPrice").innerText = "";
        return;
    }

    document.getElementById("stockTitle").innerText = `${stock.name} (${query})`;

   
    document.getElementById("chartContainer").innerHTML = `
        <iframe 
            src="https://s.tradingview.com/widgetembed/?symbol=NSE:${query}&interval=D&hidesidetoolbar=1&hidetoptoolbar=1"
            width="100%" height="400" frameborder="0">
        </iframe>
    `;

    fetchPrice(query);
}


async function fetchPrice(symbol) {
    try {
     

        const randomPrice = (Math.random() * 2000 + 100).toFixed(2);

        document.getElementById("stockPrice").innerText =
            "Price: ₹ " + randomPrice ;

    } catch {
        document.getElementById("stockPrice").innerText = "Price unavailable";
    }
}



function renderTable(data) {
    const table = document.getElementById("stockTable");
    table.innerHTML = "";

    data.forEach(stock => {
        table.innerHTML += `
        <tr>
            <td>${stock.symbol}</td>
            <td>${stock.name}</td>
            <td>${stock.pe}</td>
            <td>${stock.marketCap}</td>
            <td>
                <button onclick="addToWatchlist('${stock.symbol}')">⭐</button>
                <button onclick="addToCompare('${stock.symbol}')">📊</button>
            </td>
        </tr>`;
    });
}



function applyFilters() {
    const peMax = document.getElementById("peFilter").value;
    const mcMin = document.getElementById("mcFilter").value;

    const filtered = stocks.filter(stock =>
        (!peMax || stock.pe <= peMax) &&
        (!mcMin || stock.marketCap >= mcMin)
    );

    renderTable(filtered.slice(0, 50));
}


function addToWatchlist(symbol) {
    if (!watchlist.includes(symbol)) {
        watchlist.push(symbol);
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
        renderWatchlist();
    }
}

function removeFromWatchlist(symbol) {
    watchlist = watchlist.filter(s => s !== symbol);
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    renderWatchlist();
}

function renderWatchlist() {
    const ul = document.getElementById("watchlistItems");
    ul.innerHTML = "";

    watchlist.forEach(stock => {
        ul.innerHTML += `
        <li>
            ${stock}
            <button onclick="removeFromWatchlist('${stock}')">REMOVE </button>
        </li>`;
    });
}



function addToCompare(symbol) {
    if (!selectedCompare.includes(symbol)) {
        selectedCompare.push(symbol);
        renderCompare();
    }
}

function renderCompare() {
    const container = document.getElementById("compareSection");
    container.innerHTML = "<h3>📊 Compare Stocks</h3>";

    selectedCompare.forEach(sym => {
        container.innerHTML += `
            <iframe 
                src="https://s.tradingview.com/widgetembed/?symbol=NSE:${sym}&interval=D"
                width="300" height="200">
            </iframe>
        `;
    });
}



renderWatchlist();



function openLogin() {
    document.getElementById("loginModal").style.display = "block";
}

function openRegister() {
    document.getElementById("registerModal").style.display = "block";
}

function closeModal() {
    document.getElementById("loginModal").style.display = "none";
    document.getElementById("registerModal").style.display = "none";
}


function register() {
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    if (!email || !password) return alert("Fill all fields");

    localStorage.setItem("user", JSON.stringify({ email, password }));
    alert("Registered Successfully!");
    closeModal();
}


function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("currentUser", email);
        updateNavbar();
        closeModal();
    } else {
        alert("Invalid Credentials");
    }
}


function logout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    updateNavbar();
}


function updateNavbar() {
    const nav = document.getElementById("navAuth");

    if (localStorage.getItem("loggedIn")) {
        const user = localStorage.getItem("currentUser");

        nav.innerHTML = `
            <span>Welcome ${user}</span>
            <button class="login-btn" onclick="logout()">Logout</button>
        `;
    }
}


updateNavbar();