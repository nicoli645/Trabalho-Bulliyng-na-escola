document.addEventListener('DOMContentLoaded', () => {

    // Efeito de rolagem suave para as âncoras do menu
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Animação dos números na seção de estatísticas
    const statsSection = document.getElementById('estatisticas');
    const statsNumbers = document.querySelectorAll('.stat-number');

    const animateNumbers = () => {
        statsNumbers.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            let current = 0;
            const increment = target / 100; // Animação em 100 passos

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.innerText = target;
                    clearInterval(timer);
                } else {
                    stat.innerText = Math.ceil(current);
                }
            }, 20); // Intervalo de 20ms para a animação
        });
    };

    // Observer para verificar quando a seção de estatísticas está visível
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                observer.disconnect(); // Desconecta o observer após a animação
            }
        });
    }, { threshold: 0.5 }); // A animação começa quando 50% da seção está visível

    if (statsSection) {
        observer.observe(statsSection);
    }
});