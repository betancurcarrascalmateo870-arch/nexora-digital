(()=>{
 const nav=document.querySelector(".nav"),toggle=document.querySelector(".menu-toggle");
 toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú")});
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
 document.getElementById("year").textContent=new Date().getFullYear();
 const config=window.CASANOVA_CONFIG||{},link=document.getElementById("whatsapp-link"),number=config.whatsappNumber||"";
 const makeUrl=message=>`https://wa.me/${number}?text=${encodeURIComponent(message)}`;
 if(/^\d{10,15}$/.test(number)&&!number.endsWith("000000"))link.href=makeUrl(config.whatsappMessage||"Hola, quisiera información.");
 else link.addEventListener("click",e=>{e.preventDefault();alert("Esta es una demo: configura el WhatsApp autorizado en js/config.js antes de publicar.")});
 document.querySelectorAll("[data-property]").forEach(a=>a.addEventListener("click",()=>{
   const name=a.dataset.property;
   if(/^\d{10,15}$/.test(number)&&!number.endsWith("000000"))link.href=makeUrl(`Hola, quisiera recibir información sobre ${name}.`);
 }));
 const targets=document.querySelectorAll(".kicker,.intro-grid,.section-top,.property-grid,.steps,.quote-content,.contact-content");
 if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}
  }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  targets.forEach(el=>{el.classList.add("reveal");observer.observe(el)});
 }else targets.forEach(el=>el.classList.add("visible"));
})();