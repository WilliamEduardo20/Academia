const toggleBtns = document.querySelectorAll('.toggle-btn');
const priceElements = document.querySelectorAll('.card-price');
        
const precosMes = ['R$ 89,90/mês', 'R$ 129,90/mês', 'R$ 189,90/mês'];
const precosAno = ['R$ 863,00/ano', 'R$ 1.247,00/ano', 'R$ 1.823,00/ano'];

toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        toggleBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (btn.textContent.trim() === 'Por Ano') {
            priceElements.forEach((el, index) => {
                const isHighlight = el.classList.contains('highlight-price');
                el.textContent = precosAno[index];
                if (isHighlight) el.classList.add('highlight-price'); 
            });
        } else {
            priceElements.forEach((el, index) => {
                const isHighlight = el.classList.contains('highlight-price');
                el.textContent = precosMes[index];
                if (isHighlight) el.classList.add('highlight-price');
            });
        }
    });
});