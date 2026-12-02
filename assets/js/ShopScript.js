let product = document.getElementById("product").innerText
let tva = document.getElementById("tva").innerText
let livery = document.getElementById("livery").innerText
let total = document.getElementById("total")

function newValue(){
    if (product !== '-' && livery !== '-'){
        result = parseFloat(product) + parseFloat(livery)
        total.innerText = result
    }else if (product !== '-') {
        result = parseFloat(product)
        total.innerText = result
    }else if (livery !== '-'){
        result = parseFloat(livery)
        total.innerText = result
    }else{
        total.innerText = '-'
    }
}

newValue()


let etiquette = document.getElementById('etiquette')
let trash = document.getElementById('trash')

trash.addEventListener('click', function(){
    etiquette.remove()
})