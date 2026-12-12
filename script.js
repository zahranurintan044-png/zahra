// Ganti nomor WhatsApp di bawah dengan nomor toko, gunakan format internasional tanpa tanda +.
const WHATSAPP_NUMBER = "6281234567890";

const products = [
  {id:1,name:"Kaos Sablon DTF Custom",category:"kaos",label:"Kaos DTF",price:85000,emoji:"👕",desc:"Kaos nyaman dengan desain sablon DTF yang menarik.",bg:"visual-kaos",tag:"Favorit"},
  {id:2,name:"Kaos DTF Motif Kreatif",category:"kaos",label:"Kaos DTF",price:95000,emoji:"🎽",desc:"Pilihan gaya kasual untuk aktivitas sehari-hari.",bg:"visual-kaos",tag:"Pilihan"},
  {id:3,name:"Hiasan Dinding Besi Minimalis",category:"hiasan",label:"Hiasan Dinding",price:125000,emoji:"✺",desc:"Dekorasi besi untuk mempercantik ruang rumah Anda.",bg:"visual-hiasan",tag:"Dekorasi"},
  {id:4,name:"Wall Art Besi Geometris",category:"hiasan",label:"Hiasan Dinding",price:150000,emoji:"❖",desc:"Sentuhan dekoratif dengan tampilan modern.",bg:"visual-hiasan",tag:"Unik"},
  {id:5,name:"Mesin Pencacah Rumput",category:"mesin",label:"Mesin",price:2750000,emoji:"⚙️",desc:"Mesin bantu pencacahan rumput untuk kebutuhan usaha.",bg:"visual-mesin",tag:"Produktif"},
  {id:6,name:"Mesin Pencacah Rumput Serbaguna",category:"mesin",label:"Mesin",price:3250000,emoji:"🔩",desc:"Pilihan mesin untuk mendukung pekerjaan pengolahan rumput.",bg:"visual-mesin",tag:"Serbaguna"}
];
let cart = JSON.parse(localStorage.getItem("kreasikita_cart") || "[]");
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const grid = document.getElementById("productGrid");

function renderProducts(category="all"){
  grid.innerHTML = products.filter(p=>category==="all"||p.category===category).map(p=>`
    <article class="product-card">
      <div class="product-visual ${p.bg}"><span class="tag">${p.tag}</span><span class="emoji">${p.emoji}</span></div>
      <div class="product-info"><span class="product-category">${p.label}</span><h3>${p.name}</h3><p>${p.desc}</p>
        <div class="product-bottom"><span class="price">${rupiah(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">+ Keranjang</button></div>
      </div>
    </article>`).join("");
}
function saveCart(){localStorage.setItem("kreasikita_cart",JSON.stringify(cart));renderCart()}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Produk ditambahkan ke keranjang")}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart()}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("cartCount").textContent=count;document.getElementById("cartTotal").textContent=rupiah(total);
  const el=document.getElementById("cartItems");
  if(!cart.length){el.innerHTML='<div class="empty-cart">Keranjang masih kosong 🛍️<small>Yuk, pilih produk favoritmu.</small></div>';return}
  el.innerHTML=cart.map(x=>{const p=products.find(a=>a.id===x.id);return `<div class="cart-row"><div class="cart-thumb ${p.bg}">${p.emoji}</div><div><b>${p.name}</b><small>${rupiah(p.price)}</small><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove" onclick="removeItem(${p.id})">Hapus</button></div>`}).join("");
}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
function toggleCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("overlay").classList.toggle("show",open)}
document.getElementById("openCart").addEventListener("click",()=>toggleCart(true));
document.getElementById("closeCart").addEventListener("click",()=>toggleCart(false));
document.getElementById("overlay").addEventListener("click",()=>toggleCart(false));
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.category)});
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  if(!cart.length){showToast("Keranjang masih kosong");return}
  if(WHATSAPP_NUMBER==="6281234567890"){showToast("Atur nomor WhatsApp toko di script.js terlebih dahulu");return}
  const lines=cart.map(x=>{const p=products.find(a=>a.id===x.id);return `• ${p.name} x${x.qty} — ${rupiah(p.price*x.qty)}`});
  const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  const msg=`Halo KreasiKita, saya ingin memesan:%0A%0A${encodeURIComponent(lines.join("\n"))}%0A%0ATotal: ${encodeURIComponent(rupiah(total))}%0A%0AMohon info ketersediaan dan proses pemesanannya.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank");
});
document.getElementById("contactLink").href=`https://wa.me/${WHATSAPP_NUMBER}`;
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("show"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
