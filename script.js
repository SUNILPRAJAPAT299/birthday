const body = document.getElementById("mainBody");

body.addEventListener("click", startExperience, { once: true });
body.addEventListener("touchstart", startExperience, { once: true });

/* ===== BASIC SETUP ===== */
let started = false;
let autoSlideInterval;
let currentSlide = 0;

const music = document.getElementById("bgMusic");
music.volume = 0;

const tapText = document.getElementById("tapText");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

/* ===== START EXPERIENCE ===== */
function startExperience(e){
    if(!started){
        started = true;
        tapText.style.display = "none";
tapText.style.pointerEvents = "none"; // 🔥 THIS LINE

        tapText.style.display = "none";
        music.play().catch(()=>{});
        fadeInMusic();
        startCountdown();
        startHearts();
    }

    if(e){
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        const y = e.touches ? e.touches[0].clientY : e.clientY;
        drawHeart(x,y);
    }
}

/* ===== MUSIC ===== */
function fadeInMusic(){
    let vol = 0;
    const fade = setInterval(()=>{
        vol += 0.02;
        music.volume = Math.min(vol,0.6);
        if(vol >= 0.6) clearInterval(fade);
    },200);
}

/* ===== COUNTDOWN ===== */
let count = 3;
const countdownEl = document.getElementById("countdown");

function startCountdown(){
    const timer = setInterval(()=>{
        countdownEl.textContent = count--;
        if(count < 0){
            clearInterval(timer);
            countdownEl.style.display="none";
            startTyping();
        }
    },1000);
}

/* ===== FIRST TYPING ===== */
const text = `Wishing you love, smiles and endless happiness 💖
You mean a lot to me ✨`;

let ti = 0;
const typingEl = document.getElementById("typing");

function startTyping(){
    if(ti < text.length){
        typingEl.innerHTML += text[ti]==="\n"?"<br>":text[ti];
        ti++;
        setTimeout(startTyping,60);
    }else{
        setTimeout(showPopup,5000);
    }
}

/* ===== HEARTS ===== */
function drawHeart(x,y){
    ctx.font="20px Arial";
    ctx.fillText("💓",x,y);
    setTimeout(()=>ctx.clearRect(x-25,y-25,50,50),300);
}

function startHearts(){
    let hearts=[];
    for(let i=0;i<25;i++){
        hearts.push({
            x:Math.random()*canvas.width,
            y:Math.random()*canvas.height,
            speed:Math.random()*2+1
        });
    }

    const interval=setInterval(()=>{
        ctx.clearRect(0,0,canvas.width,canvas.height);
        hearts.forEach(h=>{
            ctx.fillText("💓",h.x,h.y);
            h.y+=h.speed;
        });
    },30);

    setTimeout(()=>{
        clearInterval(interval);
        ctx.clearRect(0,0,canvas.width,canvas.height);
    },3500);
}

/* ===== POPUP ===== */
function showPopup(){
    document.getElementById("popup").style.display="flex";
}
function closePopup(){
    document.getElementById("popup").style.display="none";
    openSlider();
}

/* ===== SLIDER ===== */
let slides;
function openSlider(){
    const popup=document.getElementById("imagePopup");
    slides=popup.querySelectorAll(".slide");
    popup.style.display="flex";
    showSlide(currentSlide);

    autoSlideInterval=setInterval(nextSlide,3000);

    let startX=0;
    popup.ontouchstart=e=>{
        startX=e.touches[0].clientX;
        clearInterval(autoSlideInterval);
    };
    popup.ontouchend=e=>{
        let endX=e.changedTouches[0].clientX;
        if(endX<startX-50) nextSlide();
        if(endX>startX+50) prevSlide();
        autoSlideInterval=setInterval(nextSlide,3000);
    };

    popup.onclick=()=>{
        clearInterval(autoSlideInterval);
        popup.style.display="none";
        showFinalImages();
    };
}

function showSlide(i){
    slides.forEach(s=>s.classList.remove("active"));
    slides[i].classList.add("active");
}
function nextSlide(){
    currentSlide=(currentSlide+1)%slides.length;
    showSlide(currentSlide);
}
function prevSlide(){
    currentSlide=(currentSlide-1+slides.length)%slides.length;
    showSlide(currentSlide);
}

/* ===== FINAL IMAGES + TRIGGER ===== */
function showFinalImages(){
    if(document.querySelector(".final-images")) return;

    const c=document.querySelector(".container");
    const sec=document.createElement("div");
    sec.className="final-images";
    sec.innerHTML=`
        <h3>💖 More Beautiful Moments 💖</h3>
        <div class="final-gallery">
            <img src="s2.JPG">
            <img src="s3.JPG">
            <img src="s4.JPG">
        </div>
    `;
    c.appendChild(sec);

    setTimeout(()=>sec.classList.add("show"),100);
    setTimeout(()=>document.getElementById("finalTrigger").classList.add("show"),1200);
}

/* ===== FINAL TEXT (ONLY TRIGGER) ===== */
const finalText=`This is not just a birthday message…
It’s a small reminder 💖

That you are loved,
you are special,
and you matter a lot 🌸

Bhondu meri jitna likhunga utna km hi padega tujhe bhi pata h bs normal hi likh rha hu 
BHONDU , BHONDU , BHONDU 😘❤️🙈🧿

TU HI mera kuch TU HI mera Sab = KUCH SAB 💕😊
lots of love bhondu ❤️

May your life be full of smiles,
dreams, and beautiful moments ✨`;

const finalBox=document.getElementById("finalBox");
const finalTyping=document.getElementById("finalTyping");
const trigger=document.getElementById("finalTrigger");

let fi=0;

trigger.onclick=()=>{
    trigger.style.display="none";
    finalBox.classList.add("show");
    finalBox.scrollIntoView({behavior:"smooth"});
    typeFinal();
};

function typeFinal(){
    if(fi<finalText.length){
        finalTyping.innerHTML+=finalText[fi]==="\n"?"<br>":finalText[fi];
        fi++;
        setTimeout(typeFinal,50);
    }else{
        setTimeout(showEndLine,800);
    }
}

function showEndLine(){
    const el=document.createElement("div");
    el.className="end-line";
    el.innerText="— The End —";
    finalBox.appendChild(el);

    setTimeout(()=>{
        el.classList.add("show");
        setTimeout(showBirthday,1200);
    },100);
}

function showBirthday(){
    const el=document.createElement("div");
    el.className="end-birthday";
    el.innerText="Happy Birthday Bhondu 😊";
    finalBox.appendChild(el);
    setTimeout(()=>el.classList.add("show"),100);
}
