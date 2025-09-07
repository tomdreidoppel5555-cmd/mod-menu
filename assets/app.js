
const PAYPAL = "https://paypal.me/MineLegends"; // your link

const PRODUCTS = [
  {id:"cod-delta", name:"BO6 / WZ / MW3 Delta", basePrice:9, tags:["Windows 10/11","Undetected"], featured:true},
  {id:"apex", name:"Apex Legends", basePrice:9, featured:true},
  {id:"dayz", name:"DayZ", basePrice:9},
  {id:"fortnite", name:"Fortnite", basePrice:9, featured:true},
  {id:"valorant", name:"Valorant", basePrice:9},
  {id:"r6", name:"Rainbow Six Siege", basePrice:9},
  {id:"pubg", name:"PUBG: Battlegrounds", basePrice:9},
  {id:"rust", name:"Rust", basePrice:9},
  {id:"war-thunder", name:"War Thunder", basePrice:9},
  {id:"marvel-rivals", name:"Marvel Rivals", basePrice:9}
];

const PRICES = [
  {key:"1d", label:"1 Day", mult:1},
  {key:"3d", label:"3 Days", mult:2.2},
  {key:"1w", label:"1 Week", mult:4.2},
  {key:"1m", label:"1 Month", mult:8.8}
];

function findProduct(id){ return PRODUCTS.find(p=>p.id===id) }

function money(n){ return "$"+n.toFixed(0) }

function mountGrid(el){
  el.innerHTML = PRODUCTS.map(p => `
    <a class="card" href="product.html?id=${p.id}">
      <div class="thumb"> ${p.name.split(" ")[0]} </div>
      <div class="body">
        <div class="row" style="justify-content:space-between">
          <strong>${p.name}</strong>
          <span class="price">${money(p.basePrice)}</span>
        </div>
        <div class="row" style="margin-top:8px">
          <span class="badge">Instant Delivery</span>
          <span class="badge">Neon</span>
        </div>
      </div>
    </a>
  `).join("");
}

function loadProductPage(){
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const p = findProduct(id);
  const title = document.querySelector("#p-title");
  const summary = document.querySelector("#p-summary");
  const opts = document.querySelector("#p-options");
  if(!p){ title.textContent="Not found"; return }
  title.textContent = p.name;
  summary.textContent = "Choose a duration and pay securely via PayPal. After paying, you can proceed to resources.";
  opts.innerHTML = PRICES.map((o,i)=>{
    const price = p.basePrice * o.mult;
    const stock = 40 + Math.floor(Math.random()*60);
    return `<div class="option">
      <div>
        <div><strong>${o.label}</strong> <span class="tag">IN STOCK (${stock})</span></div>
        <div class="notice">Fast email confirmation & receipt</div>
      </div>
      <div class="row">
        <div class="price" style="font-size:18px">${money(price)}</div>
        <a class="btn" href="${PAYPAL}/${price.toFixed(0)}" target="_blank">Buy with PayPal</a>
      </div>
    </div>`
  }).join("");
}

function submitKey(ev){
  ev.preventDefault();
  const input = document.querySelector("#key");
  const out = document.querySelector("#key-msg");
  const key = (input.value||"").trim();
  // Simple local format check
  if(!/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(key)){
    out.textContent = "Ungültiges Format. Beispiel: ABCD-1234-EFGH";
    out.style.color = "#fca5a5";
    return;
  }
  out.textContent = "Danke! Dein Key wurde lokal verifiziert.";
  out.style.color = "#a7f3d0";
  // show redirect
  document.querySelector("#after").style.display = "block";
}
