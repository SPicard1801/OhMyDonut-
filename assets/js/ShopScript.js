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

trash.addEventListener('click', function(){
    etiquette.remove()
})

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

