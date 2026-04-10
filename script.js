// ==============================================
// TEMA ESCURO / CLARO
// ==============================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Pega o tema salvo (ou usa 'light' como padrão)
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ==============================================
// MENU MOBILE (HAMBURGUER)
// ==============================================
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('active');
});

// Fecha o menu quando clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        burger.classList.remove('active');
    });
});

// ==============================================
// SMOOTH SCROLL (rolar suavemente ao clicar)
// ==============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ==============================================
// EFEITO DE DIGITAÇÃO (TYPING) no HERO
// ==============================================
const phrases = [
    'Desenvolvedor de Sistemas',
    'Estudante de TI',
    'Apaixonado por código',
    'Full-Stack em formação'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedText = document.getElementById('typed-text');

function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
        // Apagando...
        typedText.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Digitando...
        typedText.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    // Terminou de digitar a palavra
    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        setTimeout(type, 2000); // Espera 2 segundos antes de apagar
        return;
    }

    // Terminou de apagar
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    // Velocidade de digitação
    const speed = isDeleting ? 60 : 100;
    setTimeout(type, speed);
}

type(); // Inicia o efeito

// ==============================================
// ANIMAÇÃO DE REVEAL (aparecer ao rolar)
// ==============================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// ==============================================
// ANIMAÇÃO DAS BARRAS DE HABILIDADE
// ==============================================
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Ativa a barra de progresso
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => {
    skillObserver.observe(card);
});

// ==============================================
// ANIMAÇÃO DOS CARDS (fade in ao entrar na tela)
// ==============================================
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Delay escalonado para cada card
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

// Aplica nos cards de projetos e habilidades
document.querySelectorAll('.project-card, .skill-card, .about-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    cardObserver.observe(card);
});

// ==============================================
// NAVBAR: sombra ao rolar
// ==============================================
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 20) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// ==============================================
// LOG inicial no console (fun!)
// ==============================================
console.log('%c👋 Oi! Sou o Vinicius!', 'font-size:18px; font-weight:bold; color:#6366f1;');
console.log('%cPortfólio carregado com sucesso 🚀', 'font-size:13px; color:#22d3ee;');
