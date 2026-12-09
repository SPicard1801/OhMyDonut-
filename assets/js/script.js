// on recupere les trois boutton "ajouter au panier"
const addtocartBtns = document.querySelectorAll('.product__button');

addtocartBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        // on recupere le button html
        const button = e.currentTarget;
        // on recupere la balise produit qui concerne le boutton
        const product = button.closest('.product__container');

        // on crée un objet js qui represente un article a partir des donnée dans le html
        const item = {
            nom: product.querySelector('.product__name').textContent.trim(),
            prix: Number(product.querySelector('.product__price').textContent.replace(/[^\d,.-]/g, '').replace(',', '.')),
            saveur: product.querySelector('.product__taste').textContent.trim(),
            image: product.querySelector('.product').src.replace(/^.*[\\\/]/, ''),
            quantite: 1
        };
        // on recuperer la liste des articles deja dans le panier dans le localStorage
        const items = JSON.parse(localStorage.getItem('items') || '[]');

        // on verifie si le produit choisi et deja dans le panier si oui on augmente la quantité
        let produitExiste = false;
        for (let i = 0; i < items.length; i++) {
            if (items[i].nom === item.nom) {
                items[i].quantite++;
                produitExiste = true;
            }
        }

        // si le produit existe pas on l'ajoute juste tel quel dan  
        if (produitExiste === false) {
            items.push(item);
        }


        // une fois le changement fait on sauvegarde dans localStorage
        localStorage.setItem('items', JSON.stringify(items));
        // gestion du compteur dans la nav
        if (count === 0) {
            counter.classList.remove('nodisplay');
        }
        count++
        counter.textContent = count
        localStorage.setItem('counter', count)

        button.disabled = true;
        button.classList.add('added');
        button.textContent = 'Ajouté !';

        // animation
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

// chargement du compteur au chargement de la page
const counter = document.querySelector(".navbar__counter");
let count = Number(localStorage.getItem('counter')) || 0;
if (counter && count > 0) {
    counter.classList.remove('nodisplay');
    counter.textContent = count;
}