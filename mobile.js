const image = document.querySelector('#logo');
const botao = document.querySelector('#entrar');

function ajustarImagem() {
    if (window.innerWidth < 768) {
        image.src = 'fitGYM.png';
        botao.innerHTML = '<i class="fa-solid fa-user"></i>';
    } else {
        image.src = 'fitGYM-deitado.png';
        botao.innerHTML = 'ENTRAR';
    }
}

// Executa ao carregar e ao redimensionar
window.addEventListener('resize', ajustarImagem);
window.addEventListener('load', ajustarImagem);