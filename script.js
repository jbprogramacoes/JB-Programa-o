// 1. Controle do Menu Hambúrguer
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
});

// Fecha o menu ao clicar em um link no celular
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.textContent = '☰';
    });
});

// 2. Envio do Formulário para o WhatsApp
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const feedback = document.getElementById('formFeedback');

    // Substitua pelo seu número com DDI (55) + DDD + Número (apenas dígitos)
    const telefoneWhatsApp = '5588994566108'; 

    const textoFormatado = `Olá, JB Programação! Me chamo *${nome}* (${email}).\n\n*Sobre o projeto:*\n${mensagem}`;
    const urlWhatsApp = `https://wa.me{telefoneWhatsApp}?text=${encodeURIComponent(textoFormatado)}`;

    feedback.textContent = `Redirecionando para o WhatsApp, ${nome}...`;
    
    window.open(urlWhatsApp, '_blank');
    this.reset();
});
