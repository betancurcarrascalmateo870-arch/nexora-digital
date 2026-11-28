(() => {
  const products = {
    "nox-tee": {name:"NOX Essential Tee", price:79900},
    "shadow-hoodie": {name:"Shadow Hoodie", price:159900},
    "cargo-pants": {name:"Utility Cargo", price:139900},
    "graphic-tee": {name:"After Hours Tee", price:89900}
  };
  const cart = [];
  const fmt = n => "$" + n.toLocaleString("es-CO");
  const count = () => cart.reduce((sum,item)=>sum+item.qty,0);
  const total = () => cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  const drawer = document.getElementById("cart-drawer");
  const render = () => {
    document.getElementById("cart-count").textContent = count();
    document.getElementById("drawer-count").textContent = `(${count()})`;
    document.getElementById("cart-total").textContent = fmt(total());
    const root = document.getElementById("cart-items");
    root.innerHTML = "";
    if (!cart.length) { root.innerHTML = '<p class="empty-cart">Tu bolsa está vacía por ahora.</p>'; return; }
    cart.forEach((item,index) => {
      const row = document.createElement("div");
      row.className = "cart-row";
      const info = document.createElement("div");
      info.innerHTML = `<strong>${item.name}</strong><small>${item.qty} × ${fmt(item.price)}</small>`;
      const remove = document.createElement("button");
      remove.className = "remove-item"; remove.textContent = "Quitar";
      remove.addEventListener("click",()=>{cart.splice(index,1);render();});
      row.append(info,remove); root.append(row);
    });
  };
  const open = () => {document.body.classList.add("cart-open");drawer.setAttribute("aria-hidden","false");};
  const close = () => {document.body.classList.remove("cart-open");drawer.setAttribute("aria-hidden","true");};
  document.getElementById("open-cart").addEventListener("click",open);
  document.getElementById("close-cart").addEventListener("click",close);
  document.getElementById("cart-backdrop").addEventListener("click",close);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
  document.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>{
    const item=products[btn.dataset.add]; if(!item)return;
    const existing=cart.find(x=>x.name===item.name);
    if(existing)existing.qty++;else cart.push({...item,qty:1});
    render();open();
  }));
  document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".product").forEach(card=>{
      card.hidden=btn.dataset.filter!=="all" && card.dataset.category!==btn.dataset.filter;
    });
  }));
  const nav=document.querySelector(".nav"), toggle=document.querySelector(".menu-toggle");
  toggle.addEventListener("click",()=>nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
  document.getElementById("year").textContent=new Date().getFullYear();
  const num=window.NOX_CONFIG?.whatsappNumber||"";
  const contact=document.getElementById("contact-link");
  if(num && /^\d{10,15}$/.test(num) && !num.endsWith("000000")) contact.href=`https://wa.me/${num}?text=${encodeURIComponent(window.NOX_CONFIG.whatsappMessage)}`;
  else contact.addEventListener("click",e=>{e.preventDefault();alert("Demo: configura el WhatsApp autorizado en js/config.js antes de publicar.");});
  document.getElementById("checkout").addEventListener("click",()=>{
    if(!cart.length){alert("Tu bolsa está vacía.");return;}
    if(!num || num.endsWith("000000")){alert("Esta es una demo: configura el WhatsApp en js/config.js para probar el pedido.");return;}
    const lines=cart.map(x=>`${x.qty} x ${x.name} — ${fmt(x.price*x.qty)}`).join("\\n");
    const msg=`Hola, quiero consultar este pedido:\\n${lines}\\nSubtotal: ${fmt(total())}`;
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
  });
  render();
})();