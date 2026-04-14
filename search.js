// Seleciona o botão de lupa e a barra de pesquisa
const searchToggleBtn = document.querySelector('.search-toggle-btn');
const searchInput = document.querySelector('.search-input');

// Se eles existirem na página, adiciona o evento de clique
if (searchToggleBtn && searchInput) {
    searchToggleBtn.addEventListener('click', () => {
        // Alterna a classe 'active' que criamos no CSS
        searchInput.classList.toggle('active');
                
        // Se a barra acabou de ser aberta, coloca o cursor de texto nela automaticamente
        if (searchInput.classList.contains('active')) {
            searchInput.focus();
        } else {
            // Se foi fechada, limpa o texto digitado
            searchInput.value = '';
        }
    });
}