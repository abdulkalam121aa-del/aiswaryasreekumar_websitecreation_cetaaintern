// ==========================
// CETAA Premium Website JS
// ==========================

// ---------- Mobile Menu ----------
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close mobile menu after clicking
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ---------- Navbar Scroll Effect ----------
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        navbar.style.background = "rgba(20,20,20,.88)";
        navbar.style.backdropFilter = "blur(20px)";
        navbar.style.padding = "15px 8%";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";

    }else{

        navbar.style.background = "rgba(255,255,255,.10)";
        navbar.style.backdropFilter = "blur(18px)";
        navbar.style.padding = "18px 8%";
        navbar.style.boxShadow = "none";

    }

});

// ---------- Scroll Reveal ----------
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:0.15});

document.querySelectorAll(
".card,.stat-box,.timeline-item,.gallery img,.hero-content,.cta"
).forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

// ---------- Counter Animation ----------
// ===========================
// PREMIUM COUNTER ANIMATION
// ===========================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter = entry.target;

const target = +counter.dataset.target;

let count = 0;

const speed = target/120;

const updateCounter=()=>{

count += speed;

if(count < target){

counter.innerText = Math.floor(count).toLocaleString();

requestAnimationFrame(updateCounter);

}else{

counter.innerText = target.toLocaleString()+"+";

counter.parentElement.classList.add("counter-finished");

}

};

updateCounter();

counterObserver.unobserve(counter);

}

});

},{threshold:0.6});

counters.forEach(counter=>{

counterObserver.observe(counter);

});

// ---------- Smooth Button Hover ----------
document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-6px) scale(1.03)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0)";

});

});

// ---------- Gallery Click Zoom ----------
document.querySelectorAll(".gallery img").forEach(img=>{

img.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";
overlay.style.top="0";
overlay.style.left="0";
overlay.style.width="100%";
overlay.style.height="100%";
overlay.style.background="rgba(0,0,0,.9)";
overlay.style.display="flex";
overlay.style.justifyContent="center";
overlay.style.alignItems="center";
overlay.style.cursor="pointer";
overlay.style.zIndex="9999";

const image=document.createElement("img");

image.src=img.src;
image.style.maxWidth="90%";
image.style.maxHeight="90%";
image.style.borderRadius="20px";
image.style.boxShadow="0 20px 60px rgba(0,0,0,.5)";

overlay.appendChild(image);

document.body.appendChild(overlay);

overlay.onclick=()=>{

overlay.remove();

}

});

});

// ---------- Active Navigation ----------
const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

const height=section.clientHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active-link");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active-link");

}

});

});

console.log("✅ CETAA Premium Website Loaded");