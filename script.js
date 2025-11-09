/*----------------------------------------*/
/*- MUDAR DE MODO CLARO PARA MODO ESCURO -*/
/*----------------------------------------*/

const change_mod = document.querySelector('.mudar_modo_site');
const body = document.body;
const secao = document.querySelector('#portifolio-home');

change_mod.addEventListener('click', () => {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    secao.style.backgroundImage = "url('src/img/adrien-olichon.jpg')";
  } else {
    secao.style.backgroundImage = "url('src/img/emile-perron-background-img-home.jpg')";
  }
});

/*Header*/

window.addEventListener("scroll", function() {
  let header = document.querySelector('#header');
  header.classList.toggle('rolagem', window.scrollY > 0)
})

const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/*Paralex*/

window.addEventListener('scroll', function() {
  const parallax = document.getElementById('filosofia_secao');
  let scrollPosition = window.scrollY;
  let speed = parallax.getAttribute('data-speed');
  parallax.style.backgroundPositionY = `${scrollPosition * speed}px`;
});

/*Inicio*/

/*

import TubesCursor from "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js"

const app = TubesCursor(document.getElementById('canvas'), {
  tubes: {
    colors: ["#f967fb", "#53bc28", "#6958d5"],
    lights: {
      intensity: 200,
      colors: ["#83f36e", "#fe8a2e", "#ff008a", "#60aed5"]
    }
  }
})

document.body.addEventListener('click', () => {
  const colors = randomColors(3)
  const lightsColors = randomColors(4)
  console.log(colors, lightsColors)
  app.tubes.setColors(colors)
  app.tubes.setLightsColors(lightsColors)
})

function randomColors (count) {
    return new Array(count)
        .fill(0)
        .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'))
}

*/

/*Efeito de escrita*/

document.addEventListener('DOMContentLoaded', () => {
  const codBase = document.getElementById('texto_copiar');
  const codResultadoEl = document.getElementById('minhas_habilidades_linguagem_codigo');
  const codResultado = codResultadoEl.innerHTML;
  const divPorcentagem = document.getElementById('minhas_habilidades_linguagem_porcentagem');

  divPorcentagem.style.display = 'block'; // precisa estar no DOM para animar
  divPorcentagem.classList.remove('show'); // começa invisível

  function digitar(element, codResultado, i = 0) {
    element.innerHTML += codResultado[i];

    if (i < codResultado.length - 1) {
      setTimeout(() => digitar(element, codResultado, i + 1), 5);
    } else {
      codBase.style.display = 'none'
      codResultadoEl.style.display = 'none';
      divPorcentagem.classList.add('show'); // fade-in suave
    }
  }

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        digitar(codBase, codResultado);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(codBase);
});

/* SOFT SKILLS*/

const slides = document.querySelectorAll('.slides');
const btnNext = document.getElementById('next-soft');
const btnPrev = document.getElementById('prev-soft');

let currentSlide = 0;

function hideSlides() {
  slides.forEach(slide => slide.classList.remove('active-soft'));
}

function showSlide() {
  slides[currentSlide].classList.add('active-soft');
}

function nextSlide() {
  hideSlides();
  if (currentSlide === slides.length - 1) {
    currentSlide = 0;
  } else {
    currentSlide++;
  }
  showSlide();
}

function prevSlide() {
  hideSlides();
  if (currentSlide === 0) {
    currentSlide = slides.length - 1;
  } 
  else {
    currentSlide--;
  }
  showSlide();
}

btnNext.addEventListener('click', nextSlide);
btnPrev.addEventListener('click', prevSlide);

/*------------------------------------------*/
/*- EFEITO DE CLICAR E SCROLAR ATÈ A SEÇÂO -*/
/*------------------------------------------*/

const btnInicio = document.getElementById("inicio");
const btnSobre = document.getElementById("sobre");
const btnHist = document.getElementById("historic");
const btnProj = document.getElementById("project");
const btnHab = document.getElementById("hab");
const btnCont = document.getElementById("cont");

const secaoInicio = document.getElementById("portifolio-home");
const secaoSobre = document.getElementById("about_me_section");
const secaoHist = document.getElementById("secao_historico_soft_Skills");
const secaoProj = document.getElementById("projetos_feitos_local");
const secaoHab = document.querySelector(".secao_minhas_habilidades");
const secaoCont = document.getElementById("secao_contato");

  btnInicio.addEventListener("click", () => {
    secaoInicio.scrollIntoView({ behavior: "smooth" });
  });

  btnSobre.addEventListener("click", () => {
    secaoSobre.scrollIntoView({ behavior: "smooth" });
  });

  btnHist.addEventListener("click", () => {
    secaoHist.scrollIntoView({ behavior: "smooth" });
  });

  btnHab.addEventListener("click", () => {
    secaoHab.scrollIntoView({ behavior: "smooth" });
  });

  btnProj.addEventListener("click", () => {
    secaoProj.scrollIntoView({ behavior: "smooth" });
  });

  btnCont.addEventListener("click", () => {
    secaoCont.scrollIntoView({ behavior: "smooth" });
  });











