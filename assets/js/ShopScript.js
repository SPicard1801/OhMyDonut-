let product = document.getElementById("product").innerText
let tva = document.getElementById("tva").innerText
let livery = document.getElementById("livery").innerText
let total = document.getElementById("total")
let etiquette = document.getElementById('etiquette')
let trash = document.getElementById('trash')
let validation = document.getElementById('validation')
let adPopUp = document.getElementById("adPopUp")
let end = document.getElementById('end')
let code = document.getElementById('code')
let validate = document.getElementById('validate')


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