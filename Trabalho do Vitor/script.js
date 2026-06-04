/* ==========================
   LOADER
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }, 1000);

});

/* ==========================
   MENU MOBILE
========================== */

const menuBtn = document.querySelector(".menu-mobile");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("show");

    });

}

/* ==========================
   FECHAR MENU AO CLICAR
========================== */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});

/* ==========================
   ANIMAÇÕES SCROLL
========================== */

const reveals = document.querySelectorAll(".reveal");

function revealElements(){

    reveals.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop =
        element.getBoundingClientRect().top;

        const revealPoint = 100;

        if(elementTop < windowHeight - revealPoint){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealElements);

revealElements();

/* ==========================
   BOTÃO TOPO
========================== */

const topoBtn = document.getElementById("topo");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topoBtn.style.opacity = "1";
        topoBtn.style.visibility = "visible";

    }else{

        topoBtn.style.opacity = "0";
        topoBtn.style.visibility = "hidden";

    }

});

topoBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

/* ==========================
   NAVBAR DINÂMICA
========================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        navbar.style.background =
        "rgba(15,76,129,.95)";

        navbar.style.padding =
        "15px 8%";

    }else{

        navbar.style.background =
        "rgba(0,0,0,.25)";

        navbar.style.padding =
        "20px 8%";

    }

});

/* ==========================
   CONTADORES
========================== */

const counters =
document.querySelectorAll(".contador");

let contadorAtivado = false;

function iniciarContadores(){

    if(contadorAtivado) return;

    const section =
    document.querySelector(".estatisticas");

    if(!section) return;

    const top =
    section.getBoundingClientRect().top;

    if(top < window.innerHeight){

        contadorAtivado = true;

        counters.forEach(counter => {

            const target =
            Number(counter.dataset.target);

            let count = 0;

            const speed = target / 120;

            const updateCounter = () => {

                if(count < target){

                    count += speed;

                    counter.innerText =
                    Math.floor(count);

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText = target;

                }

            };

            updateCounter();

        });

    }

}

window.addEventListener("scroll",
iniciarContadores);

iniciarContadores();

/* ==========================
   LIGHTBOX GALERIA
========================== */

const fotos =
document.querySelectorAll(".foto");

const lightbox =
document.getElementById("lightbox");

const imagemLightbox =
document.getElementById("imagem-lightbox");

const fecharLightbox =
document.getElementById("fechar-lightbox");

fotos.forEach(foto => {

    foto.addEventListener("click", () => {

        lightbox.style.display = "flex";

        imagemLightbox.src = foto.src;

    });

});

if(fecharLightbox){

    fecharLightbox.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

}

if(lightbox){

    lightbox.addEventListener("click", (e) => {

        if(e.target === lightbox){

            lightbox.style.display = "none";

        }

    });

}

/* ==========================
   EFEITO DIGITAÇÃO HERO
========================== */

const heroTitle =
document.querySelector(".hero h1");

if(heroTitle){

    const textoOriginal =
    heroTitle.innerText;

    heroTitle.innerText = "";

    let i = 0;

    function escrever(){

        if(i < textoOriginal.length){

            heroTitle.innerHTML +=
            textoOriginal.charAt(i);

            i++;

            setTimeout(escrever, 60);

        }

    }

    escrever();

}

/* ==========================
   PARALLAX HERO
========================== */

window.addEventListener("scroll", () => {

    const hero =
    document.querySelector(".hero");

    if(hero){

        let offset =
        window.pageYOffset;

        hero.style.backgroundPositionY =
        offset * 0.5 + "px";

    }

});

/* ==========================
   SCROLL SUAVE LINKS
========================== */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* ==========================
   EFEITO HOVER CARDS
========================== */

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0px)";

    });

});

/* ==========================
   MENSAGEM CONSOLE
========================== */

console.log(
"Projeto Prainha Vila Velha carregado com sucesso!"
);