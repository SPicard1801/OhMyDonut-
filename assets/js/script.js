const promobtn = document.getElementById('promobtn');
const promopopup = document.getElementById('promopopup')
const header = document.getElementById('header')
const footer = document.getElementById('footer')
const main = document.getElementById('main')

promobtn.addEventListener('click', openpopup)

function openpopup() {
    promopopup.classList.toggle('promopopup--open')
}