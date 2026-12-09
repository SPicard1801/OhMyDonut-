const productValue = document.getElementById('product')
const tvaValue = document.getElementById('tva')
const liveryValue = document.getElementById('livery')
const reduceValue = document.getElementById('reduce')
const totalValue = document.getElementById('total')
const total = document.getElementById("total")
const etiquette = document.getElementById('etiquette')
const trash = document.getElementById('trash')
const validation = document.getElementById('validation')
const adPopUp = document.getElementById("adPopUp")
const end = document.getElementById('end')
const code = document.getElementById('code')
const validate = document.getElementById('validate')
const up = document.getElementById('up')
const down = document.getElementById("down")
const quantity = document.getElementById("quantity")
const shop__panier = document.getElementById('shop__panier');
let value = JSON.parse(localStorage.getItem('items'));

validation.addEventListener('click', function () {
    document.getElementById('header').style.opacity = 0.2
    document.getElementById('shop').style.opacity = 0.2
    document.getElementById('footer').style.opacity = 0.2
    displayPopup()
    value = [];
    display();
    calc()
    save();
    localStorage.setItem('counter', JSON.stringify(0));
    document.getElementById('navbar__counter').textContent = null
})

end.addEventListener('click', function () {
    document.getElementById('header').style.opacity = 1
    document.getElementById('shop').style.opacity = 1
    document.getElementById('footer').style.opacity = 1
    displayPopup()
})

function displayPopup() {
    adPopUp.classList.toggle('popUp--open');
}

validate.addEventListener('click', function () {
    if (code.value == 'OMD26') {
        reduceValue.textContent = '-10%'
    }else{
        reduceValue.textContent = '-'
    }
    calc()
})


/**
 * Permet de créé un element et de l'intégré directement au DOM
 * 
 * @example
 * const etiquette__image = createEl('div', etiquette, {
 *  id: 'etiquette__image',
 *  class: 'etiquette__image',
 *  style: {
 *      backgroundImage: `url('../assets/img/${el.image}')`,
 *  }
 * });
 * 
 * @param {string} name nom de la balise à crée
 * @param {HTMLElement} parent element du DOM dans lequel ajouter le nouvel élément crée
 * @param {object} data détails du nouvel élément HTML
 * @returns {HTMLElement} element créé et aujouter au DOM
 */
function createEl(name, parent, data = {}) {
    const el = document.createElement(name)

    if (data.class) el.className = data.class;
    if (data.id) el.id = data.id;
    if (data.text) el.textContent = data.text;

    if (data.style) {
        for (const key in data.style) {
            if (!Object.hasOwn(data.style, key)) continue;
            el.style[key] = data.style[key];
        }
    }

    parent.appendChild(el);
    return el;
}

function display() {
    shop__panier.innerHTML = "";

    if (value.length == 0) {
        
        createEl('p', shop__panier, {class: 'liter-regular', id: 'noneShop', text: "Vous n'avez malheureusement pas d'articles dans le panier."})

        return;
    }

    for (let i = 0; i < value.length; i++) {
        const el = value[i];

        const etiquette = createEl('div', shop__panier, {
            id: 'etiquette', class: 'etiquette'
        });

        const etiquette__image = createEl('div', etiquette, {
            id: 'etiquette__image',
            class: 'etiquette__image',
            style: {
                backgroundImage: `url('../assets/img/${el.image}')`,
            }
        });

        const etiquette__description = createEl('div', etiquette, { class: 'etiquette__description' })
        const donutName = createEl('p', etiquette__description, { class: 'lilita-one-regular donut__name', text: el.nom });
        const flavour = createEl('p', etiquette__description, {class : 'liter-regular description', text: el.saveur})
        const price = createEl('p', etiquette__description, {class: 'liter-regular description', text: 'Prix : '+el.prix+'€'})
        const etiquette__number = createEl('div', etiquette, {class: 'etiquette__number'})
        const number = createEl('div', etiquette__number, {class: 'number'})
        const number__zone = createEl('div', number, {class: 'number__zone'})
        const quantity = createEl('p', number__zone, {class: 'lilita-one-regular', id: `quantity__${el.name}`, text: el.quantite})
        const number__gestion = createEl('div', number, {class: 'number__gestion'})
        const number__gestionUp = createEl('div', number__gestion, {class: 'number__gestionUp', id: 'up'})
        number__gestionUp.addEventListener('click', () => actionUp(i));
        const more = createEl('p', number__gestionUp, {class: 'lilita-one-regular', text: '+'})
        const number__gestionDown = createEl('div', number__gestion, {class: 'number__gestionDown', id:'down'})
        number__gestionDown.addEventListener('click', () => actionDown(i))
        const less = createEl('p', number__gestionDown, {class: 'lilita-one-regular', text: '-'})
        const etiquette__dustbin = createEl('div', etiquette, {class: 'etiquette__dustbin', id: 'trash'})
        const trash = document.createElement('ion-icon')
        trash.setAttribute('name', 'trash-outline')
        trash.className = 'trash'
        trash.addEventListener('click', () => actionTrash(i))
        etiquette__dustbin.appendChild(trash)
    }
}

/**
 * calcul le prix total des articles et l'affiche dans le panier
 * @returns 
 */
function calc() {
    if (value.length == 0) {
        productValue.innerText = '-';
        tvaValue.innerText = "-";
        liveryValue.innerText = '-'
        totalValue.innerText = '-'
        return;
    }

    let addition = 0;
    let nbr = 0;

    for (const el of value) {
        addition += parseFloat(el.prix) * el.quantite;
        nbr += el.quantite
    }

    productValue.innerText = addition + '€';
    tvaValue.innerText = Number((addition * 0.055).toFixed(2)) + "€";
    if (addition <= 30) {
        liveryValue.innerText = '2.30€';
        if (reduceValue.textContent == '-10%'){
            totalValue.innerText = Number(((addition + 2.30)*0.9).toFixed(2)) + '€';
        }else{
            console.log(reduceValue.textContent)
            totalValue.innerText = addition + 2.30 + '€';
        }
    } else {
        liveryValue.innerText = 'Offerte'
        if (reduceValue.textContent == '-10%'){
            totalValue.innerText = addition*0.9 + '€';
        }else{
            totalValue.innerText = addition + '€';
        }
    }
    document.getElementById('navbar__counter').textContent = nbr
    localStorage.setItem('counter', JSON.stringify(nbr))
}

function save() {
    localStorage.setItem('items', JSON.stringify(value));
}


/**
 * Ajoute +1 a la quantité d'un article
 * @param {number} id id de l'article a modifier 
 */
function actionUp(id) {
    value[id].quantite++;
    display();
    calc();
    save();
}

function actionDown(id) {
    if (value[id].quantite > 1){
        value[id].quantite--;
        display();
        calc();
        save();
    }
}

function actionTrash(id) {
    value.splice(id, 1);
    display();
    calc();
    save();
    if (value.length === 0){
        document.getElementById('navbar__counter').textContent = null
        localStorage.setItem('counter', JSON.stringify(0));
        document.getElementById('navbar__counter').classList.toggle('nodisplay')
    }
}


display()
calc();