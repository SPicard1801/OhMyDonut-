const addtocartBtns = document.querySelectorAll('.product__button');
const counter = document.querySelector(".navbar__counter");
let count = Number(localStorage.getItem('counter')) || 0;
if (counter && count > 0) {
    counter.classList.remove('nodisplay');
    counter.textContent = count;
}
addtocartBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const button = e.currentTarget;
        const product = button.closest('.product__container');
        const item = {
            nom: product.querySelector('.product__name').textContent.trim(),
            prix: Number(product.querySelector('.product__price').textContent.replace(/[^\d,.-]/g, '').replace(',', '.')),
            saveur: product.querySelector('.product__taste').textContent.trim(),
            image: product.querySelector('.product').src.replace(/^.*[\\\/]/, ''),
            quantite: 1
        };
        const items = JSON.parse(localStorage.getItem('items') || '[]');
        let produitExiste = false;
        for (let i = 0; i < items.length; i++) {
            if (items[i].nom === item.nom) {
                items[i].quantite++;
                produitExiste = true;
            }
        }
        if (produitExiste === false) {
            items.push(item);
        }
        localStorage.setItem('items', JSON.stringify(items));
        if (count === 0) {
            counter.classList.remove('nodisplay');
        }
        count++
        counter.textContent = count
        localStorage.setItem('counter', count)
        button.disabled = true;
        button.classList.add('added');
        button.textContent = 'Ajouté !';
        const rect = button.getBoundingClientRect();
        confetti({
            particleCount: 80,
            spread: 70,
            origin: {
                x: (rect.left + rect.width / 2) / window.innerWidth,
                y: (rect.top + rect.height / 2) / window.innerHeight
            },
            colors: ['#e19aa6', '#faf0ea', '#301509'],
            startVelocity: 35,
            gravity: 0.9,
            ticks: 150,
            scalar: 0.9
        });
        setTimeout(() => {
            button.classList.remove('added');
            button.textContent = 'Ajouter au panier';
            button.disabled = false;
        }, 1200);
    });
});


