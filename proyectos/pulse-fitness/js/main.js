(() => {
  const nav=document.querySelector(".nav");
  const toggle=document.querySelector(".menu-toggle");
  toggle.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded",String(open));
    toggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");
  }));
  document.getElementById("year").textContent=new Date().getFullYear();
  // Revelado progresivo al entrar en pantalla (con fallback si IntersectionObserver no existe).
  const revealTargets=document.querySelectorAll(".section-label,.philosophy-grid,.section-heading,.program-grid,.stats>div,.plan-grid,.schedule-table,.schedule-title,.cta-content");
  revealTargets.forEach(el=>el.classList.add("reveal"));
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12});
    revealTargets.forEach(el=>observer.observe(el));
  }else{
    revealTargets.forEach(el=>el.classList.add("visible"));
  }
  const config=window.PULSE_CONFIG||{};
  const link=document.getElementById("whatsapp-link");
  const number=config.whatsappNumber||"";
  if(/^\d{10,15}$/.test(number)&&!number.endsWith("000000")){
    link.href=`https://wa.me/${number}?text=${encodeURIComponent(config.whatsappMessage||"Hola, quiero información.")}`;
  }else{
    link.addEventListener("click",event=>{
      event.preventDefault();
      alert("Esta es una demo: configura el WhatsApp autorizado en js/config.js antes de publicar.");
    });
  }
})();