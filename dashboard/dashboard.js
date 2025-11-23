//login check and logout-------------------------------------
const user = localStorage.getItem("marketSimUser");

if (!user) {
    // Not logged in → redirect to login
    window.location.href = "../login/login.html";
}

function logout() {
    localStorage.removeItem("marketSimUser");
    window.location.href = "../login/login.html";
}

//stock info---------------------------------------------
const STOCKS = {
    "AAPL": { base: 227.16, trend: 0.05, vol: 0.3 },
    "MSFT": { base: 421.52, trend: -0.03, vol: 0.25 },
    "AMZN": { base: 175.83, trend: 0.04, vol: 0.4 },
    "GOOGL": { base: 168.42, trend: 0.02, vol: 0.3 },
    "TSLA": { base: 253.40, trend: -0.06, vol: 0.5 },
    "META": { base: 466.91, trend: 0.03, vol: 0.35 },
    "NVDA": { base: 1220.34, trend: 0.1, vol: 0.8 }
};

//declarations--------------------------------------------
const openModal = document.querySelectorAll(".openModal");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const qty = document.getElementById("qty");
const cost = document.getElementById("cost");
const cancelbtn=document.querySelector(".cancel-btn")

//buy button-----------------------------------------------
/*  <div id="modal" class="modal">
    <!-- Modal Box -->
    <div class="modal-content">
        <span id="closeModal" class="close">&times;</span>

        <h2>Buy Reliance Industries (RELIANCE)</h2>
        <p>Current Price: ₹3,546.77</p>

        <label>Quantity</label>
        <input type="number" id="qty" min="1" value="1">

        <p id="max">Max you can buy: 27 shares</p>

        <h3>Total Cost: <span id="cost">₹3,546.77</span></h3>

        <div class="footer">
        <button class="cancel-btn">Cancel</button>
        <button class="confirm-btn" id="confirm-btn">Confirm Buy</button>
        </div>
    </div>
    </div>*/

openModal.forEach(bybtn=>{
    bybtn.addEventListener("click",popup=>{
        modal.style.display="flex";
        closeModal.onclick=()=>{
            modal.style.display="none";
        }
        cancelbtn.onclick=()=>{
            modal.style.display="none"
        }
    })

    
})



//stocks price trend---------------------------------------------------------
function nextPrice(symbol) {
    const stock = STOCKS[symbol];


    let movement =
        stock.trend +                       // fixed pattern movement
        (Math.random() - 0.5) * stock.vol;  // small random noise

    stock.base = +(stock.base + movement).toFixed(2);
    return stock.base;
}

// ---------- UPDATE DOM ---------- //
function updateStocks() {
    const rows = document.querySelectorAll(".cmp");

    rows.forEach(row => {
        const symbol = row.querySelector(".cmpnm").textContent.trim();
        const priceElem = row.querySelector(".cp");
        const changeElem = row.querySelector(".change");

        const oldPrice = parseFloat(priceElem.textContent.replace("$", ""));
        const newPrice = nextPrice(symbol);

        const diff = newPrice - oldPrice;
        const percent = (diff / oldPrice) * 100;

        // update price
        priceElem.textContent = `$${newPrice.toFixed(2)}`;

        // update change
        let arrow = diff >= 0 ? "▲" : "▼";
        changeElem.textContent = `${arrow} ${percent.toFixed(2)}%`;

        // update color
        if (diff >= 0) {
            changeElem.classList.remove("text-red-600");
            changeElem.classList.add("text-green-600");
        } else {
            changeElem.classList.remove("text-green-600");
            changeElem.classList.add("text-red-600");
        }
    });
}



// ---------- START UPDATES EVERY 2 SECONDS ---------- //
setInterval(updateStocks, 5000);
updateStocks();


