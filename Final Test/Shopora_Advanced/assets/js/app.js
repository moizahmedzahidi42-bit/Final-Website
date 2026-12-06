(() => {
const C = window.SHOPORA_CONFIG || { owner: "Your Name", brand: "Shopora", startYear: 2026 };
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const I = (n, c = "") => `<img class="i ${/^(heart|ill-)/.test(n) ? "keep " : ""}${c}" src="assets/img/icons/${n}${c.includes("fill") ? "-fill" : ""}.svg" alt="">`;
const PH = "assets/img/placeholder.svg";
const pic = p => `<img src="${esc(p.img || PH)}" alt="${esc(p.name)}" loading="lazy">`;
const toImg = f => new Promise(res => { if (!f || !f.size) return res(null); const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 700 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .8)); }; im.onerror = () => res(null); im.src = rd.result; }; rd.onerror = () => res(null); rd.readAsDataURL(f); });
const K = "sp3_";
const get = (k, d) => { try { const v = localStorage.getItem(K + k); return v === null ? d : JSON.parse(v); } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch { toast("Browser storage is unavailable."); } };
const money = n => "Rs. " + Number(n || 0).toLocaleString("en-PK");
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const H = async s => crypto.subtle ? [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("sp3" + s)))].map(b => b.toString(16).padStart(2, "0")).join("") : "p:" + s;
let tt; const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2300); };
const COUPONS = { SAVE10: { pct: 10 }, WELCOME200: { flat: 200 } };
const STATUS = ["Pending", "Approved", "Rejected", "Processing", "Completed", "Cancelled"];
const MAX_CART_ITEMS = 10;
const S = { of: "All", oq: "", q: "", sort: "featured", cat: "All", cart: false, modal: null };

const seed = [
  ["Studio Wireless Headphones", "Electronics", 7499, 8999, 18, "🎧", 250, "Immersive sound with soft cushions and all-day battery."],
  ["Minimal Smart Watch", "Electronics", 6299, 7499, 12, "⌚", 205, "Activity tracking and notifications, beautifully simple."],
  ["Everyday Backpack", "Fashion", 2899, 3499, 24, "🎒", 20, "A durable, clean-lined backpack for work and travel."],
  ["Ceramic Desk Lamp", "Home", 2199, 0, 9, "💡", 45, "Warm ambient light for a calm workspace."],
  ["Performance Sneakers", "Fashion", 5499, 6499, 15, "👟", 160, "Lightweight comfort for everyday movement."],
  ["Insulated Travel Bottle", "Home", 1299, 1599, 31, "🥤", 175, "Keeps drinks hot or cold for hours."],
  ["Mechanical Keyboard", "Electronics", 8999, 9999, 7, "⌨️", 280, "Tactile typing in a compact, solid build."],
  ["Skincare Essentials Set", "Beauty", 3199, 3799, 20, "🧴", 330, "A simple daily-care routine in one set."]
];
async function init() {
  if (!get("products")) set("products", seed.map((a, i) => ({ id: "p" + (101 + i), name: a[0], cat: a[1], price: a[2], old: a[3], stock: a[4], emoji: a[5], hue: a[6], img: "assets/img/p" + (101 + i) + ".svg", desc: a[7], rating: +(4.4 + (i * 7 % 6) / 10).toFixed(1), tag: i < 3 ? ["BESTSELLER", "TRENDING", "POPULAR"][i] : "" })));
  const photoSet = ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=85', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=85', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=85', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&auto=format&fit=crop&q=85', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=85', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&auto=format&fit=crop&q=85', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900&auto=format&fit=crop&q=85', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&auto=format&fit=crop&q=85'];
  const pr = get("products", []);
  if (pr.some(x => !x.img || /^assets\/img\/p10[1-8]\.svg$/.test(x.img))) set("products", pr.map(x => ({ ...x, img: /^p10[1-8]$/.test(x.id) ? photoSet[Number(x.id.slice(1)) - 101] : (x.img || PH) })));
  if (!get("cats")) set("cats", ["Electronics", "Fashion", "Home", "Beauty"]);
  const existingUsers = get("users", []);
  if (!existingUsers.some(u => u.role === "admin" && u.email === "admin@shopora.com")) {
    existingUsers.push({ id: "u-admin", name: "Shopora Admin", email: "admin@shopora.com", pw: await H("Admin@123"), role: "admin" });
    set("users", existingUsers);
  }
  ["orders", "cart", "wish"].forEach(k => get(k) === undefined && set(k, []));
  { const od = get("orders", []); let changed = false; od.forEach(o => { if (o.status === "Placed") { o.status = "Pending"; o.history = (o.history || []).map(h => h.s === "Placed" ? { ...h, s: "Pending" } : h); changed = true; } if (o.status === "Delivered" || o.status === "Shipped") { o.status = "Completed"; changed = true; } }); if (changed) set("orders", od); }
  document.documentElement.setAttribute("data-theme", get("theme") || "light");
  render();
}

const products = () => get("products", []);
const me = () => { const id = get("session", null); return id ? get("users", []).find(u => u.id === id) || null : null; };
const tint = p => `background:linear-gradient(135deg,hsl(${p.hue} 90% 88%),hsl(${(p.hue + 35) % 360} 85% 76%))`;
function calc() {
  const ps = products();
  const lines = get("cart", []).map(l => ({ ...l, p: ps.find(p => p.id === l.id) })).filter(l => l.p);
  const sub = lines.reduce((n, l) => n + l.p.price * l.qty, 0), cp = COUPONS[get("coupon", "")];
  const disc = cp ? Math.min(sub, cp.pct ? Math.round(sub * cp.pct / 100) : cp.flat) : 0, ship = !sub || sub >= 5000 ? 0 : 250;
  return { lines, sub, disc, ship, total: sub - disc + ship, count: lines.reduce((n, l) => n + l.qty, 0) };
}
function addCart(id, n = 1) {
  const p = products().find(x => x.id === id); if (!p || p.stock < 1) return toast("Out of stock.");
  const c = get("cart", []), l = c.find(x => x.id === id), have = l ? l.qty : 0;
  if (have + n > p.stock) return toast("Only " + p.stock + " available.");
  const total = c.reduce((sum, item) => sum + item.qty, 0);
  if (total + n > MAX_CART_ITEMS) return toast(`Cart limit is ${MAX_CART_ITEMS} items. Remove an item to continue.`);
  l ? l.qty += n : c.push({ id, qty: n }); set("cart", c); toast("Added to cart."); render();
}

/* ---------- storefront views ---------- */
function card(p) {
  const w = get("wish", []).includes(p.id);
  return `<article class="card"><div class="tile" data-go="#/product/${p.id}">${pic(p)}${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}<button class="wish" data-act="wish" data-id="${p.id}" aria-label="Wishlist">${I("heart", w ? "fill" : "")}</button></div><div class="cb"><small>${esc(p.cat)}</small><h3>${esc(p.name)}</h3><div class="mute">★ ${p.rating} · ${p.stock > 0 ? p.stock + " left" : "Sold out"}</div><div class="between"><div><span class="price">${money(p.price)}</span>${p.old ? `<span class="old">${money(p.old)}</span>` : ""}</div><button class="btn sm acc" data-act="add" data-id="${p.id}" ${p.stock < 1 ? "disabled" : ""}>Add</button></div></div></article>`;
}
function list() {
  const w = get("wish", []), q = S.q.toLowerCase();
  let l = products().filter(p => (S.cat === "All" || (S.cat === "♥" ? w.includes(p.id) : p.cat === S.cat)) && `${p.name} ${p.cat} ${p.desc}`.toLowerCase().includes(q));
  const f = { "price-low": (a, b) => a.price - b.price, "price-high": (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, name: (a, b) => a.name.localeCompare(b.name) }[S.sort];
  if (f) l.sort(f);
  return l.length ? l.map(card).join("") : `<div class="empty" style="grid-column:1/-1"><div class="e">${I("ill-search")}</div><h3>Nothing found</h3><p>Try another search or category.</p></div>`;
}
const vHome = () => `<section class="hero"><div class="stack" style="align-content:center"><span style="font-weight:700;letter-spacing:.15em;font-size:12px">NEW SEASON · FREE DELIVERY OVER RS. 5,000</span><h1>Everyday things, <br>made better.</h1><p>Hand-picked products with clear prices and easy checkout. Use code <b>SAVE10</b> for 10% off.</p><div><a class="btn" href="#shop" data-act="scroll">Shop the collection →</a></div></div><div class="art"><img src="assets/img/hero.svg" alt=""></div></section>
<section id="shop"><div class="between" style="flex-wrap:wrap"><div><h2>Featured products</h2><small class="mute">Cart limit: ${MAX_CART_ITEMS} items per order</small></div><select id="sort" style="width:auto"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option><option value="name">Name A–Z</option></select></div>
<div class="chips">${["All", ...get("cats", [])].map(c => `<button class="chip ${S.cat === c ? "on" : ""}" data-act="cat" data-id="${esc(c)}">${c === "♥" ? "♥ Wishlist" : esc(c)}</button>`).join("")}</div><div class="grid" id="grid">${list()}</div></section>`;
function vProduct(id) {
  const p = products().find(x => x.id === id); if (!p) return `<div class="empty"><div class="e">${I("ill-search")}</div><h3>Product not found</h3><a class="btn" href="#/">Back to shop</a></div>`;
  return `<div class="pd"><div class="tile">${pic(p)}</div><div class="stack" style="align-content:center"><small class="mute">${esc(p.cat)}</small><h1>${esc(p.name)}</h1><div class="mute">★ ${p.rating} · ${p.stock > 0 ? p.stock + " in stock" : "Sold out"}</div><div><span class="price" style="font-size:30px">${money(p.price)}</span>${p.old ? `<span class="old">${money(p.old)}</span>` : ""}</div><p>${esc(p.desc)}</p><div class="row"><button class="btn acc" data-act="add" data-id="${p.id}" ${p.stock < 1 ? "disabled" : ""}>Add to cart</button><button class="btn ghost" data-act="wish" data-id="${p.id}">${I("heart", get("wish", []).includes(p.id) ? "fill" : "")} ${get("wish", []).includes(p.id) ? "Saved" : "Save"}</button></div></div></div>`;
}
function drawer() {
  const c = calc();
  return `<div class="drawer ${S.cart ? "open" : ""}"><div class="scrim" data-act="close"></div><aside class="sheet"><div class="between"><h2>Your cart (${c.count})</h2><button class="ic" data-act="close" aria-label="Close">${I("close")}</button></div>${c.lines.length ? c.lines.map(l => `<div class="line"><div class="th">${pic(l.p)}</div><div><b>${esc(l.p.name)}</b><div class="mute">${money(l.p.price)}</div><div class="qty"><button data-act="qty" data-id="${l.id}" data-d="-1">−</button>${l.qty}<button data-act="qty" data-id="${l.id}" data-d="1">+</button></div></div><div style="text-align:right"><b>${money(l.p.price * l.qty)}</b><br><button class="btn sm ghost" data-act="rm" data-id="${l.id}">Remove</button></div></div>`).join("") : `<div class="empty"><div class="e">${I("ill-cart")}</div><p>Your cart is empty.</p></div>`}
<form data-form="coupon" class="row"><input id="cpn" placeholder="Coupon code" value="${esc(get("coupon", ""))}"><button class="btn sm">Apply</button></form>
<div><div class="sum"><span>Subtotal</span><span>${money(c.sub)}</span></div>${c.disc ? `<div class="sum"><span>Discount</span><span>− ${money(c.disc)}</span></div>` : ""}<div class="sum"><span>Delivery</span><span>${c.ship ? money(c.ship) : "FREE"}</span></div><div class="sum t"><span>Total</span><span>${money(c.total)}</span></div></div><a class="btn acc" href="#/checkout" data-act="close" ${c.lines.length ? "" : 'style="pointer-events:none;opacity:.4"'}>Checkout →</a></aside></div>`;
}
function vCheckout() {
  const c = calc(), u = me();
  if (!c.lines.length) return `<div class="empty"><div class="e">${I("ill-cart")}</div><h3>Your cart is empty</h3><a class="btn" href="#/">Start shopping</a></div>`;
  if (!u) return `<div class="empty"><div class="e">${I("ill-user")}</div><h3>Sign in to check out</h3><a class="btn" href="#/login" data-next="checkout">Sign in</a></div>`;
  return `<div class="two"><form class="panel stack" data-form="checkout"><h2>Delivery details</h2><div class="fg"><label>Full name<input name="name" required value="${esc(u.name)}"></label><label>Phone<input name="phone" required pattern="[0-9+ \\(\\)\\-]{7,18}" placeholder="03XX XXXXXXX"></label><label class="full">Address<textarea name="address" rows="3" required></textarea></label><label>City<input name="city" required></label><label>Postal code<input name="zip" required></label><label class="full">Payment<select name="pay"><option>Cash on Delivery</option><option>Card (demo only)</option><option>Bank transfer (demo only)</option></select></label></div><p class="mute">No real payment is taken — card and bank options are demo selections.</p><button class="btn acc">Place order · ${money(c.total)}</button></form><aside class="panel"><h3>Summary</h3>${c.lines.map(l => `<div class="sum"><span>${esc(l.p.name)} × ${l.qty}</span><span>${money(l.p.price * l.qty)}</span></div>`).join("")}<div class="sum t"><span>Total</span><span>${money(c.total)}</span></div></aside></div>`;
}
function vOrders() {
  const u = me(); if (!u) return `<div class="empty"><div class="e">${I("ill-user")}</div><h3>Sign in to view orders</h3><a class="btn" href="#/login">Sign in</a></div>`;
  const os = get("orders", []).filter(o => o.uid === u.id);
  return `<div class="between" style="margin:28px 0"><h1>My orders</h1><button class="btn ghost sm" data-act="logout">Sign out</button></div><div class="stack">${os.length ? os.map(o => `<div class="panel"><div class="between"><div><b>${esc(o.id)}</b><div class="mute">${new Date(o.at).toLocaleString()}</div></div><span class="pill ${o.status}">${o.status}</span></div><p>${o.items.map(i => `<span class="oi"><img src="${esc(i.img || PH)}" alt="">${esc(i.name)} × ${i.qty}</span>`).join("<br>")}</p><div class="between"><span class="mute">${esc(o.pay)}${o.coupon ? " · " + esc(o.coupon) : ""}</span><div class="row"><b>${money(o.total)}</b><a class="btn sm ghost" href="#/track/${o.id}">Track</a>${o.status === "Pending" ? `<button class="btn sm red" data-act="cancel" data-id="${o.id}">Cancel order</button>` : ""}</div></div></div>`).join("") : `<div class="empty"><div class="e">${I("ill-box")}</div><h3>No orders yet</h3></div>`}</div>`;
}
const vWish = () => { const w = get("wish", []), l = products().filter(p => w.includes(p.id)); return `<h1 style="margin:28px 0 18px">Your wishlist</h1>` + (l.length ? `<div class="grid">${l.map(card).join("")}</div>` : `<div class="empty"><div class="e">${I("ill-heart")}</div><h3>No saved items yet</h3><p>Tap the heart on any product to save it.</p><a class="btn" href="#/">Browse products</a></div>`); };
const vAuth = signup => `<div class="auth"><aside class="aside"><a class="logo" href="#/"><span class="lm">${I("bag", "w")}</span><span>shopora<b>.</b></span></a><div><h2>${signup ? "Join Shopora today." : "Good to see you again."}</h2><p>${signup ? "Create a free account to check out faster and track every order." : "Sign in to pick up where you left off."}</p><ul class="perks"><li>${I("check", "w")}Free delivery over Rs. 5,000</li><li>${I("check", "w")}Track every order in one place</li><li>${I("check", "w")}Save favourites to your wishlist</li></ul></div><img src="assets/img/login-art.svg" alt=""></aside><section class="form"><a class="back" href="#/">← Back to shop</a><div class="stack" style="max-width:380px;width:100%"><a class="logo mlogo" href="#/"><span class="lm">${I("bag", "w")}</span><span>shopora<b>.</b></span></a><h1>${signup ? "Create your account" : "Sign in"}</h1><p class="mute" style="margin:0">${signup ? "It takes less than a minute." : "Enter your details to continue."}</p><form class="stack" data-form="${signup ? "signup" : "login"}">${signup ? `<label>Full name<input name="name" required minlength="2" autocomplete="name"></label>` : ""}<label>Email<input type="email" name="email" required autocomplete="email" placeholder="you@example.com"></label><label>Password${signup ? " (8+ characters)" : ""}<div class="pw"><input type="password" name="password" required ${signup ? 'minlength="8"' : ""} autocomplete="${signup ? "new-password" : "current-password"}"><button type="button" data-act="eye" aria-label="Show password">${I("eye")}</button></div></label>${signup ? `<label>Confirm password<input type="password" name="confirmPassword" required minlength="8" autocomplete="new-password"></label>` : ""}<div id="msg" style="color:var(--bad)"></div><button class="btn acc big">${signup ? "Create account" : "Sign in"}</button></form><p class="mute" style="margin:0">${signup ? 'Already have an account? <a href="#/login"><b>Sign in</b></a>' : 'New to Shopora? <a href="#/signup"><b>Create an account</b></a>'}</p></div></section></div>`;

const STEPS = [["Pending", "Pending", "Waiting for admin approval."], ["Approved", "Approved", "Your order has been approved."], ["Processing", "Processing", "Your items are being prepared."], ["Completed", "Completed", "Order completed. Enjoy!"]];
function timeline(o) {
  const h = o.history || [{ s: "Pending", at: o.at }], can = o.status === "Cancelled", cur = STEPS.findIndex(x => x[0] === o.status);
  return `<div class="panel"><div class="between" style="flex-wrap:wrap"><div><h2>${esc(o.id)}</h2><div class="mute">Placed ${new Date(o.at).toLocaleString()}</div></div><span class="pill ${o.status}">${o.status}</span></div>${can ? `<div class="canc">This order was cancelled${h.find(x => x.s === "Cancelled") ? " on " + new Date(h.find(x => x.s === "Cancelled").at).toLocaleString() : ""}.</div>` : ""}<div class="steps">${STEPS.map(([k, t, d], i) => { const e = h.find(x => x.s === k), done = can ? !!e : i <= cur; return `<div class="st ${done ? "done" : ""} ${!can && i === cur ? "now" : ""}"><span class="dot">${i + 1}</span><b>${t}</b><small>${e ? new Date(e.at).toLocaleString() : d}</small></div>`; }).join("")}</div><hr style="border:0;border-top:1px solid var(--line)"><p>${o.items.map(i => `<span class="oi"><img src="${esc(i.img || PH)}" alt="">${esc(i.name)} × ${i.qty}</span>`).join("<br>")}</p><div class="two" style="margin:0;grid-template-columns:1fr 1fr;gap:16px"><div><b>Delivery to</b><div class="mute">${esc(o.name)} · ${esc(o.phone || "")}<br>${esc(o.address || "")}, ${esc(o.city || "")} ${esc(o.zip || "")}</div></div><div><b>Payment</b><div class="mute">${esc(o.pay)}<br>Total ${money(o.total)}</div></div></div></div>`;
}
function vTrack(id) {
  const u = me(); if (!u) return `<div class="empty"><div class="e">${I("ill-user")}</div><h3>Sign in to track your orders</h3><a class="btn acc" href="#/login">Sign in</a></div>`;
  const mine = get("orders", []).filter(o => o.uid === u.id), o = id ? mine.find(x => x.id === id.toUpperCase()) : null;
  return `<h1 style="margin:28px 0 16px">Track your order</h1><form class="panel row" data-form="track" style="margin-bottom:18px"><input name="oid" required placeholder="Enter your order number, e.g. SO-AB12CD" value="${esc(id || "")}"><button class="btn acc">Track</button></form>` + (id ? (o ? timeline(o) : `<div class="panel"><b>No order found with that number on your account.</b><p class="mute">Check the number in My Orders and try again.</p></div>`) : `<div class="stack">${mine.length ? mine.map(x => `<div class="panel between"><div><b>${esc(x.id)}</b><div class="mute">${new Date(x.at).toLocaleDateString()} · ${money(x.total)}</div></div><div class="row"><span class="pill ${x.status}">${x.status}</span><a class="btn sm" href="#/track/${x.id}">Track</a></div></div>`).join("") : `<div class="empty"><div class="e">${I("ill-box")}</div><h3>No orders to track yet</h3><a class="btn acc" href="#/">Start shopping</a></div>`}</div>`);
}
const vStaff = () => `<div class="staff"><form class="panel stack" data-form="staff"><div class="between"><div class="logo"><span class="lm">${I("bag", "w")}</span><span>shopora<b>.</b></span></div><button type="button" class="ic" data-act="theme" aria-label="Toggle theme">${I(document.documentElement.getAttribute("data-theme") === "dark" ? "sun" : "moon")}</button></div><h2>Admin portal</h2><p class="mute">Sign in to manage products, customers and orders.</p><div class="admin-hint"><b>Demo access</b><span>admin@shopora.com</span><span>Admin@123</span></div><label>Email<input type="email" name="email" required autocomplete="username"></label><label>Password<input type="password" name="password" required autocomplete="current-password"></label><div id="msg" style="color:var(--bad)"></div><button class="btn acc">Sign in</button><a class="mute" href="#/">← Back to shop</a></form></div>`;

/* ---------- admin views ---------- */
const acct = o => { const u = get("users", []).find(x => x.id === o.uid); return { name: u ? u.name : o.name, email: u ? u.email : (o.email || "") }; };
const NEXT = { Pending: [["Approved", "Approve"], ["Rejected", "Reject"]], Approved: [["Processing", "Start processing"]], Processing: [["Completed", "Mark completed"]] };
function orderRows() {
  const q = (S.oq || "").toLowerCase();
  return get("orders", []).filter(o => (S.of === "All" || o.status === S.of) && `${o.id} ${acct(o).name} ${acct(o).email}`.toLowerCase().includes(q)).map(o => { const a = acct(o), nx = NEXT[o.status] || [];
    return `<tr><td><b>${esc(o.id)}</b><div class="mute">${new Date(o.at).toLocaleString()}</div></td><td><b>${esc(a.name)}</b><div class="mute">${esc(a.email)}</div></td><td class="wrapc">${o.items.map(i => `<div class="oi"><img src="${esc(i.img || PH)}" alt="">${esc(i.name)} × ${i.qty}</div>`).join("")}</td><td class="wrapc">${esc(o.name)} · ${esc(o.phone || "")}<div class="mute">${esc(o.address || "")}, ${esc(o.city || "")}</div></td><td>${money(o.total)}<div class="mute">${esc(o.pay)}</div></td><td><span class="pill ${o.status}">${o.status}</span></td><td>${nx.map(([st, l]) => `<button class="btn sm acc" data-act="ost" data-id="${o.id}" data-s="${st}">${l}</button>`).join(" ")} ${nx.length ? `<button class="btn sm red" data-act="ost" data-id="${o.id}" data-s="Cancelled">Cancel</button>` : '<span class="mute">Closed</span>'}</td></tr>`; }).join("") || `<tr><td colspan="7" class="mute">No orders match.</td></tr>`;
}
function vAdmin(sec) {
  const ps = products(), os = get("orders", []), cs = get("cats", []), pend = os.filter(o => o.status === "Pending").length;
  const body = {
    "": () => {
      const rev = os.filter(o => o.status !== "Cancelled").reduce((n, o) => n + o.total, 0), mx = Math.max(1, ...STATUS.map(x => os.filter(o => o.status === x).length));
      return `<h2>Dashboard</h2><div class="stats"><div class="stat">Products<b>${ps.length}</b></div><div class="stat">Categories<b>${cs.length}</b></div><div class="stat">Customers<b>${get("users", []).filter(u => u.role !== "admin").length}</b></div><div class="stat">Total orders<b>${os.length}</b></div><div class="stat">Pending orders<b>${pend}</b></div><div class="stat">Completed<b>${os.filter(o => o.status === "Completed").length}</b></div></div><div class="two"><div class="panel"><h3>Orders by status</h3>${STATUS.map(x => { const n = os.filter(o => o.status === x).length; return `<div class="bar"><span>${x}</span><span><i style="width:${n / mx * 100}%"></i></span><b>${n}</b></div>`; }).join("")}</div><div class="panel"><h3>Low stock</h3>${ps.filter(p => p.stock < 10).map(p => `<div class="sum"><span class="oi">${pic(p)}${esc(p.name)}</span><b>${p.stock}</b></div>`).join("") || '<p class="mute">All stocked up.</p>'}</div></div><form data-form="pw" class="panel stack" style="max-width:420px"><h3>Change admin password</h3><label>Current password<input type="password" name="cur" required></label><label>New password (8+ characters)<input type="password" name="new" required minlength="8"></label><button class="btn sm">Update password</button></form>`;
    },
    orders: () => `<h2>Customer orders</h2><div class="chips" style="margin:14px 0 6px">${["All", ...STATUS].map(x => `<button class="chip ${S.of === x ? "on" : ""}" data-act="ofilter" data-id="${x}">${x}${x === "All" ? "" : " (" + os.filter(o => o.status === x).length + ")"}</button>`).join("")}</div><input id="oq" placeholder="Search by order number, account name or email…" value="${esc(S.oq)}" style="max-width:440px;margin-bottom:14px"><div class="tw"><table><tr><th>Order</th><th>Account</th><th>Items</th><th>Delivery</th><th>Total</th><th>Status</th><th>Action</th></tr><tbody id="otb">${orderRows()}</tbody></table></div>`,
    customers: () => { const cu = get("users", []).filter(u => u.role !== "admin"); return `<h2>Customers</h2><div class="tw" style="margin-top:16px"><table><tr><th>Account name</th><th>Email</th><th>Orders</th><th>Spent</th><th></th></tr>${cu.map(c => { const m = os.filter(o => o.uid === c.id); return `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.email)}</td><td>${m.length}</td><td>${money(m.filter(o => o.status !== "Cancelled").reduce((n, o) => n + o.total, 0))}</td><td><button class="btn sm ghost" data-act="vcust" data-id="${esc(c.email)}">View orders</button></td></tr>`; }).join("") || '<tr><td colspan="5" class="mute">No customers yet.</td></tr>'}</table></div>`; },
    products: () => `<div class="between"><h2>Products</h2><button class="btn acc sm" data-act="newp">+ New product</button></div><div class="tw" style="margin-top:16px"><table><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr>${ps.map(p => `<tr><td><span class="oi">${pic(p)}${esc(p.name)}</span></td><td>${esc(p.cat)}</td><td>${money(p.price)}</td><td>${p.stock}</td><td><button class="btn sm ghost" data-act="editp" data-id="${p.id}">Edit</button> <button class="btn sm red" data-act="delp" data-id="${p.id}">Delete</button></td></tr>`).join("")}</table></div>`,
    categories: () => `<h2>Categories</h2><form data-form="cat" class="row" style="margin:16px 0"><input name="name" required maxlength="30" placeholder="New category" style="max-width:300px"><button class="btn acc sm">Add</button></form><div class="tw"><table><tr><th>Name</th><th>Products</th><th></th></tr>${cs.map(c => `<tr><td>${esc(c)}</td><td>${ps.filter(p => p.cat === c).length}</td><td><button class="btn sm ghost" data-act="editcat" data-id="${esc(c)}">Rename</button> <button class="btn sm red" data-act="delcat" data-id="${esc(c)}">Delete</button></td></tr>`).join("")}</table></div>`
  }[sec];
  return `<div class="adm"><aside class="side"><a class="logo" href="#/"><span class="lm">${I("bag", "w")}</span><span>shopora<b>.</b></span></a>${[["", "Dashboard"], ["orders", "Orders"], ["customers", "Customers"], ["products", "Products"], ["categories", "Categories"]].map(([h, t]) => `<a class="${sec === h ? "on" : ""}" href="#/admin${h ? "/" + h : ""}">${t}${h === "orders" && pend ? `<span class="bd">${pend}</span>` : ""}</a>`).join("")}<a href="#/">Storefront</a><button data-act="theme" class="theme-admin">${I(document.documentElement.getAttribute("data-theme") === "dark" ? "sun" : "moon")} Switch theme</button><button data-act="logout">Sign out</button><div class="cp">© ${yr()} ${esc(C.owner)}</div></aside><main class="main">${body ? body() : ""}</main></div>${modal()}`;
}
function modal() {
  if (!S.modal) return "";
  const p = S.modal === "new" ? { name: "", cat: get("cats", [])[0], price: "", old: "", stock: "", emoji: "📦", desc: "" } : products().find(x => x.id === S.modal); if (!p) return "";
  return `<div class="modal"><div class="scrim" data-act="close"></div><form class="panel stack" data-form="product"><h2>${S.modal === "new" ? "New product" : "Edit product"}</h2><div class="fg"><label class="full">Name<input name="name" required value="${esc(p.name)}"></label><label>Category<select name="cat">${get("cats", []).map(c => `<option ${c === p.cat ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label><label class="full">Product image URL<input type="url" name="imgurl" placeholder="https://example.com/product.jpg" value="${/^https?:/i.test(p.img || "") ? esc(p.img) : ""}"></label><label>Or upload image<input type="file" name="imgfile" accept="image/*"></label><label>Price (Rs.)<input name="price" type="number" min="0" required value="${p.price}"></label><label>Old price<input name="old" type="number" min="0" value="${p.old || ""}"></label><label>Stock<input name="stock" type="number" min="0" required value="${p.stock}"></label><label class="full">Description<textarea name="desc" rows="3">${esc(p.desc)}</textarea></label></div><div class="row"><button class="btn acc">Save</button><button type="button" class="btn ghost" data-act="close">Cancel</button></div></form></div>`;
}

/* ---------- shell + router ---------- */
const yr = () => { const y = new Date().getFullYear(); return C.startYear && C.startYear < y ? C.startYear + "–" + y : y; };
function render() {
  const [, a, b] = (location.hash || "#/").split("/"), u = me(), route = a || "";
  if (route === "admin") { if (!u || u.role !== "admin") { location.hash = "#/"; return; } $("#app").innerHTML = vAdmin(b || ""); return; }
  if (route === "staff") { $("#app").innerHTML = vStaff(); return; }
  if (route === "login" || route === "signup") { $("#app").innerHTML = vAuth(route === "signup"); return; }
  const view = route === "track" ? vTrack(b ? decodeURIComponent(b) : "") : route === "wishlist" ? vWish() : route === "product" ? vProduct(b) : route === "checkout" ? vCheckout() : route === "orders" ? vOrders() : route === "login" ? vAuth(false) : route === "signup" ? vAuth(true) : vHome();
  const n = calc().count;
  const wn = get("wish", []).length, dark = document.documentElement.getAttribute("data-theme") === "dark";
  const nav = [["", "Shop"], ["wishlist", "Wishlist"], ["orders", "My Orders"], ["track", "Track Order"]];
  $("#app").innerHTML = `<div class="ann">Free delivery on orders above Rs. 5,000 · Code SAVE10 = 10% off</div><header class="top"><div class="wrap nb"><a class="logo" href="#/"><span class="lm">${I("bag", "w")}</span><span>shopora<b>.</b></span></a><nav class="pillnav">${nav.map(([h, t]) => `<a class="${route === h ? "on" : ""}" href="#/${h}">${t}</a>`).join("")}</nav><label class="sb">${I("search")}<input id="q" placeholder="Search products…" value="${esc(S.q)}"></label><div class="acts"><button class="ic" data-act="theme" aria-label="Toggle theme">${I(dark ? "sun" : "moon")}</button><button class="ic hcart" data-act="cart" aria-label="Cart">${I("cart")}${n ? `<em>${n}</em>` : ""}</button>${u ? `<a class="me" href="${u.role === "admin" ? "#/admin" : "#/orders"}"><span class="av">${esc(u.name[0].toUpperCase())}</span><span class="mn">${esc(u.name)}</span></a>` : `<a class="btn sm" href="#/login">Sign in</a>`}</div></div></header><main class="wrap">${view}</main><footer class="ft"><div class="wrap between" style="flex-wrap:wrap"><span>© ${yr()} ${esc(C.owner)}. All rights reserved.</span><span>${esc(C.brand)} — demo storefront, no real payments.</span></div></footer>${drawer()}<div class="tabbar"><a class="${route === "" ? "on" : ""}" href="#/">${I("home")}Home</a><a class="${route === "wishlist" ? "on" : ""}" href="#/wishlist">${I("heart")}Saved${wn ? `<em>${wn}</em>` : ""}</a><button data-act="cart">${I("cart")}Cart${n ? `<em>${n}</em>` : ""}</button><a class="${route === "orders" || route === "track" ? "on" : ""}" href="${u ? "#/orders" : "#/login"}">${I("user")}${u ? "Orders" : "Sign in"}</a></div>`;
  if (document.activeElement === document.body && S.focusQ) { const q = $("#q"); q.focus(); q.setSelectionRange(q.value.length, q.value.length); S.focusQ = false; }
}
window.addEventListener("hashchange", () => { S.cart = false; S.modal = null; render(); scrollTo(0, 0); });

/* ---------- events ---------- */
document.addEventListener("click", async e => {
  const g = e.target.closest("[data-go]"); if (g && !e.target.closest("[data-act]")) { location.hash = g.dataset.go; return; }
  const t = e.target.closest("[data-act]"); if (!t) return;
  const a = t.dataset.act, id = t.dataset.id, ps = products();
  if (a === "add") return addCart(id);
  if (a === "qty") { const c = get("cart", []), l = c.find(x => x.id === id), p = ps.find(x => x.id === id); if (!l || !p) return; l.qty += +t.dataset.d; if (l.qty > p.stock) { l.qty = p.stock; toast("Maximum stock reached."); } if (c.reduce((sum, item) => sum + item.qty, 0) > MAX_CART_ITEMS) { l.qty--; toast(`Cart limit is ${MAX_CART_ITEMS} items.`); } set("cart", c.filter(x => x.qty > 0)); return render(); }
  if (a === "rm") { set("cart", get("cart", []).filter(x => x.id !== id)); return render(); }
  if (a === "wish") { const w = get("wish", []), on = w.includes(id); set("wish", on ? w.filter(x => x !== id) : [...w, id]); toast(on ? "Removed from wishlist." : "Saved to wishlist."); return render(); }
  if (a === "cart") { S.cart = !S.cart; return render(); }
  if (a === "close") { S.cart = false; S.modal = null; return render(); }
  if (a === "theme") { const d = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", d); set("theme", d); return render(); }
  if (a === "cat") { S.cat = id; return render(); }
  if (a === "scroll") { e.preventDefault(); return $("#shop")?.scrollIntoView({ behavior: "smooth" }); }
  if (a === "eye") { const i = t.parentElement.querySelector("input"); i.type = i.type === "password" ? "text" : "password"; return; }
  if (a === "demo") { document.querySelector("[name=email]").value = "admin@shopora.com"; document.querySelector("[name=password]").value = "Admin@123"; return; }
  if (a === "ost") { if (t.dataset.s === "Cancelled" && !confirm("Cancel this order? Stock will be returned.")) return; setStatus(id, t.dataset.s); toast("Order " + t.dataset.s.toLowerCase() + "."); return render(); }
  if (a === "ofilter") { S.of = id; return render(); }
  if (a === "vcust") { S.oq = id; S.of = "All"; location.hash = "#/admin/orders"; return; }
  if (a === "logout") { set("session", null); location.hash = "#/"; return render(); }
  if (a === "newp") { S.modal = "new"; return render(); }
  if (a === "editp") { S.modal = id; return render(); }
  if (a === "delp" && confirm("Delete this product?")) { set("products", ps.filter(p => p.id !== id)); set("cart", get("cart", []).filter(x => x.id !== id)); toast("Product deleted."); return render(); }
  if (a === "editcat") { const name = prompt("Rename category", id); if (!name || !name.trim() || name.trim() === id) return; const next = name.trim(); const cats = get("cats", []); if (cats.some(c => c.toLowerCase() === next.toLowerCase())) return toast("That category already exists."); set("cats", cats.map(c => c === id ? next : c)); set("products", ps.map(p => p.cat === id ? { ...p, cat: next } : p)); return render(); }
  if (a === "delcat") { if (ps.some(p => p.cat === id)) return toast("Move or delete its products first."); set("cats", get("cats", []).filter(c => c !== id)); return render(); }
  if (a === "cancel" && confirm("Cancel this order? This is available before admin processing begins.")) { const target = get("orders", []).find(o => o.id === id); if (!target || target.status !== "Pending") return toast("This order can no longer be cancelled online."); setStatus(id, "Cancelled"); toast("Order cancelled."); return render(); }
});
function setStatus(id, status) {
  const os = get("orders", []), o = os.find(x => x.id === id); if (!o || ["Cancelled", "Completed", "Rejected"].includes(o.status)) return;
  if (status === "Cancelled" || status === "Rejected") { const ps = products(); o.items.forEach(i => { const p = ps.find(x => x.id === i.id); if (p) p.stock += i.qty; }); set("products", ps); }
  o.history = o.history || [{ s: "Pending", at: o.at }]; o.history.push({ s: status, at: new Date().toISOString() });
  o.status = status; set("orders", os);
}
document.addEventListener("change", e => {
  if (e.target.id === "sort") { S.sort = e.target.value; $("#grid").innerHTML = list(); }
  if (e.target.dataset.status) { setStatus(e.target.dataset.status, e.target.value); toast("Status updated."); render(); }
});
document.addEventListener("input", e => { if (e.target.id === "q") { S.q = e.target.value; if (location.hash && location.hash !== "#/") { location.hash = "#/"; S.focusQ = true; } else if ($("#grid")) $("#grid").innerHTML = list(); } });
document.addEventListener("submit", async e => {
  const f = e.target.dataset.form; if (!f) return; e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target)), msg = t => { const m = $("#msg"); if (m) m.textContent = t; };
  if (f === "coupon") { const v = $("#cpn").value.trim().toUpperCase(); if (v && !COUPONS[v]) return toast("Invalid coupon code."); set("coupon", v); toast(v ? "Coupon applied." : "Coupon removed."); return render(); }
  if (f === "login") { const em = d.email.trim().toLowerCase(), h = await H(d.password), u = get("users", []).find(x => x.email === em && x.pw === h); if (!u || u.role === "admin") return msg("Incorrect email or password."); set("session", u.id); location.hash = u.role === "admin" ? "#/admin" : (get("cart", []).length ? "#/checkout" : "#/orders"); return; }
  if (f === "signup") { const em = d.email.trim().toLowerCase(), us = get("users", []); if (d.password !== d.confirmPassword) return msg("Passwords do not match."); if (us.some(x => x.email === em)) return msg("An account with this email already exists."); const u = { id: uid("u"), name: d.name.trim(), email: em, pw: await H(d.password), role: "customer" }; set("users", [...us, u]); set("session", u.id); location.hash = "#/orders"; return; }
  if (f === "staff") {
    const em = d.email.trim().toLowerCase(), h = await H(d.password);
    let users = get("users", []);
    let u = users.find(x => x.email === em && x.role === "admin" && (x.pw === h || (em === "admin@shopora.com" && d.password === "Admin@123")));
    if (!u && em === "admin@shopora.com" && d.password === "Admin@123") {
      u = { id: "u-admin", name: "Shopora Admin", email: em, pw: h, role: "admin" };
      users = users.filter(x => x.email !== em); users.push(u); set("users", users);
    }
    if (!u) return msg("Incorrect email or password. Use the demo admin credentials shown below.");
    if (u.pw !== h) { u.pw = h; set("users", users); }
    set("session", u.id); location.hash = "#/admin"; return;
  }
  if (f === "track") { location.hash = "#/track/" + encodeURIComponent(d.oid.trim().toUpperCase()); return; }
  if (f === "pw") { const u = me(); if (!u || u.role !== "admin") return; if (await H(d.cur) !== u.pw) return toast("Current password is incorrect."); const us = get("users", []); us.find(x => x.id === u.id).pw = await H(d.new); set("users", us); e.target.reset(); return toast("Password updated."); }
  if (f === "cat") { const n = d.name.trim(), cs = get("cats", []); if (!n || cs.some(c => c.toLowerCase() === n.toLowerCase())) return toast("Enter a new category name."); set("cats", [...cs, n]); return render(); }
  if (f === "product") { const ps = products(), p = { name: d.name.trim(), cat: d.cat, price: Math.max(0, +d.price), old: Math.max(0, +d.old || 0), stock: Math.max(0, Math.floor(+d.stock)), desc: d.desc }; const up = await toImg(d.imgfile); if (up) p.img = up; else if (d.imgurl && /^https?:\/\//i.test(d.imgurl.trim())) p.img = d.imgurl.trim(); if (!p.name) return toast("Enter a product name."); if (S.modal === "new") ps.unshift({ img: PH, ...p, id: uid("p"), hue: Math.floor(Math.random() * 360), rating: 4.5, tag: "NEW" }); else Object.assign(ps.find(x => x.id === S.modal), p); set("products", ps); S.modal = null; toast("Product saved."); return render(); }
  if (f === "checkout") {
    const u = me(), c = calc(), ps = products(); if (!u) return toast("Please sign in first.");
    for (const l of c.lines) if (l.p.stock < l.qty) return toast(l.p.name + " no longer has enough stock.");
    const o = { id: "SO-" + Math.random().toString(36).slice(2, 8).toUpperCase(), uid: u.id, name: d.name, phone: d.phone, address: d.address, city: d.city, zip: d.zip, pay: d.pay, coupon: c.disc ? get("coupon", "") : "", items: c.lines.map(l => ({ id: l.id, name: l.p.name, img: l.p.img, price: l.p.price, qty: l.qty })), sub: c.sub, disc: c.disc, ship: c.ship, total: c.total, status: "Pending", at: new Date().toISOString() }; o.history = [{ s: "Pending", at: o.at }]; o.email = u.email;
    c.lines.forEach(l => { ps.find(p => p.id === l.id).stock -= l.qty; });
    set("products", ps); set("orders", [o, ...get("orders", [])]); set("cart", []); set("coupon", ""); render();
    $("#app").querySelector("main").innerHTML = `<div class="empty"><div class="e">${I("ill-check")}</div><h2>Order placed!</h2><p>Your order number is <b>${o.id}</b>.</p><a class="btn acc" href="#/track/${o.id}">Track this order</a> <a class="btn ghost" href="#/orders">My orders</a></div>`; return;
  }
});
document.addEventListener("input", e => { if (e.target.id === "oq") { S.oq = e.target.value; const t = $("#otb"); if (t) t.innerHTML = orderRows(); } });
init();
})();
