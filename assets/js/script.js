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
            image: product.querySelector('.product').src.replace(/^.*[\/]/, '')
        };
        const items = JSON.parse(localStorage.getItem('items') || '[]');
        items.push(item);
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


let value = JSON.parse(localStorage.getItem('items'));

console.log(value);


for (let i = 0; i < value.length; i++) {
    const name = value[i].nom;
    const prix = value[i].prix;
    const saveur = value[i].saveur;
    const image = value[i].image;
    addArticle(name, prix, saveur, image)
}





function addArticle(name, prix, saveur, image) {
    const shop__panier = document.getElementById('shop__panier')

    const etiquette = document.createElement('div')
    etiquette.className = 'etiquette'
    etiquette.setAttribute('id', 'etiquette')
    shop__panier.appendChild(etiquette)

    const etiquette__image = document.createElement('div')
    etiquette__image.className = 'etiquette__image'
    etiquette__image.style.backgroundImage = `url('../assets/img/${image}')`
    etiquette__image.setAttribute('id', 'etiquette__image')
    etiquette.appendChild(etiquette__image)

    const etiquette__description = document.createElement('div')
    etiquette__description.className = 'etiquette__description'
    etiquette.appendChild(etiquette__description)

    const donutName = document.createElement('p')
    donutName.className = 'lilita-one-regular donut__name'
    donutName.textContent = name
    etiquette__description.appendChild(donutName)

    const flavour = document.createElement('p')
    flavour.className = 'liter-regular description'
    flavour.textContent = saveur
    etiquette__description.appendChild(flavour)

    const price = document.createElement('p')
    price.className = 'liter-regular description'
    price.textContent = 'Prix : ' + prix + '€'
    etiquette__description.appendChild(price)

    const etiquette__number = document.createElement('div')
    etiquette__number.className = 'etiquette__number'
    etiquette.appendChild(etiquette__number)

    const number = document.createElement('div')
    number.className = 'number'
    etiquette__number.appendChild(number)

    const number__zone = document.createElement('div')
    number__zone.className = 'number__zone'
    number.appendChild(number__zone)

    const quantity = document.createElement('p')
    quantity.className = 'lilita-one-regular'
    quantity.setAttribute('id', 'quantity')
    quantity.textContent = '1'
    number__zone.appendChild(quantity)

    const number__gestion = document.createElement('div')
    number__gestion.className = 'number__gestion'
    number.appendChild(number__gestion)

    const number__gestionUp = document.createElement('div')
    number__gestionUp.className = 'number__gestionUp'
    number__gestionUp.setAttribute('id', 'up')
    number__gestion.appendChild(number__gestionUp)

    const more = document.createElement('p')
    more.className = 'lilita-one-regular'
    more.textContent = '+'
    number__gestionUp.appendChild(more)

    const number__gestionDown = document.createElement('div')
    number__gestionDown.className = 'number__gestionDown'
    number__gestionDown.setAttribute('id', 'down')
    number__gestion.appendChild(number__gestionDown)

    const less = document.createElement('p')
    less.className = 'lilita-one-regular'
    less.textContent = '-'
    number__gestionDown.appendChild(less)

    const etiquette__dustbin = document.createElement('div')
    etiquette__dustbin.className = 'etiquette__dustbin'
    etiquette.appendChild(etiquette__dustbin)

    const trash = document.createElement('ion-icon')
    trash.setAttribute('name', 'trash-outline')
    trash.setAttribute('id', 'trash')
    trash.className = 'trash'
    etiquette__dustbin.appendChild(trash)
}