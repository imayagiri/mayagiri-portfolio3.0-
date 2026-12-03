const menu=document.getElementById("menu"),nav=document.getElementById("nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
["resume-btn","resume-btn2"].forEach(id=>document.getElementById(id).addEventListener("click",e=>{e.preventDefault();window.print()}));

const box=document.getElementById("lightbox"),img=document.getElementById("lightbox-img");
document.querySelectorAll(".cert-card").forEach(card=>card.addEventListener("click",()=>{
  img.src=card.dataset.img;img.alt=card.dataset.title;
  document.getElementById("lightbox-title").textContent=card.dataset.title;
  box.classList.add("open");box.setAttribute("aria-hidden","false");
}));
function closeBox(){box.classList.remove("open");box.setAttribute("aria-hidden","true");img.src=""}
document.getElementById("close").addEventListener("click",closeBox);
box.addEventListener("click",e=>{if(e.target===box)closeBox()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBox()});

const sections=[...document.querySelectorAll("main section[id]")];
const links=[...document.querySelectorAll("#nav a")];
const observer=new IntersectionObserver(entries=>entries.forEach(en=>{
  if(en.isIntersecting){links.forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+en.target.id))}
}),{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>observer.observe(s));
