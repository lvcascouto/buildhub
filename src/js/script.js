// ---------------------------------------------------
// Lógica Menu Toggle - Section Header
// ---------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Seleciona o checkbox que controla o estado do menu
  const menuToggle = document.getElementById('menu-toggle');
  
  // Seleciona todos os itens clicáveis dentro da lista do menu (links e o botão)
  const menuItems = document.querySelectorAll('nav ul li a, nav ul li button');

  // Adiciona um ouvinte de evento de clique a cada um desses itens
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      // Se o checkbox estiver marcado (menu aberto), nós o desmarcamos
      if (menuToggle && menuToggle.checked) {
        menuToggle.checked = false;
      }
    });
  });
});

// ---------------------------------------------------
// Lógica da animação dos números - Section Results
// ---------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  const speed = 300;

  const startAnimation = (entries, observer) => {
    entries.forEach((entry) => {
      // Se a seção apareceu na tela
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute("data-target");

        const updateCount = () => {
          const count = +counter.innerText;
          // Calcula o incremento baseado na velocidade
          const inc = target / speed;

          if (count < target) {
            // Arredonda para cima e soma
            counter.innerText = Math.ceil(count + inc);
            // Chama a função novamente na próxima renderização do navegador
            requestAnimationFrame(updateCount);
          } else {
            // Garante que o número final fique exato ao data-target
            counter.innerText = target;
          }
        };

        updateCount();
        // Para de observar depois que a animação rodar 1 vez
        observer.unobserve(counter);
      }
    });
  };

  // Cria o observador que vigia os números
  const observer = new IntersectionObserver(startAnimation, {
    threshold: 0.5, // Só dispara quando pelo menos 50% do número estiver visível na tela
  });

  // Começa a observar cada um dos elementos
  counters.forEach((counter) => {
    observer.observe(counter);
  });
});
