const product = document.getElementById("product").innerText
const tva = document.getElementById("tva").innerText
const livery = document.getElementById("livery").innerText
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


function newValue(){
    if (product !== '-' && livery !== '-'){
        result = parseFloat(product) + parseFloat(livery)
        total.innerText = result + '€'
    }else if (product !== '-') {
        result = parseFloat(product)
        total.innerText = result + '€'
    }else if (livery !== '-'){
        result = parseFloat(livery)
        total.innerText = result + '€'
    }else{
        total.innerText = '-'
    }
}

newValue()

validation.addEventListener('click', function(){
    document.getElementById('header').style.opacity = 0.2
    document.getElementById('shop').style.opacity = 0.2
    document.getElementById('footer').style.opacity = 0.2
    displayPopup()
})

end.addEventListener('click', function(){
    document.getElementById('header').style.opacity = 1
    document.getElementById('shop').style.opacity = 1
    document.getElementById('footer').style.opacity = 1
    displayPopup()
})

function displayPopup() {
    adPopUp.classList.toggle('popUp--open');
}

validate.addEventListener('click', function(){
    if (code.value == 'OMD26'){
        console.log('coucou');
    }else{
        console.log('hello');
    }
})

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
    etiquette__dustbin.setAttribute('id', 'trash')
    etiquette.appendChild(etiquette__dustbin)

    const trash = document.createElement('ion-icon')
    trash.setAttribute('name', 'trash-outline')
    trash.className = 'trash'
    trash.addEventListener('click', function(){
        etiquette.remove()
        let items = JSON.parse(localStorage.getItem('items'));
        let counter = localStorage.getItem('counter')
        for (let i = 0; i < items.length; i++) {
            if (items[i].nom === name){
                items.splice(i, 1);
                counter = counter - 1;
                break;
            }
        }
        localStorage.setItem('items', JSON.stringify(items));
        localStorage.setItem('counter', counter)
    })
    etiquette__dustbin.appendChild(trash)
}



