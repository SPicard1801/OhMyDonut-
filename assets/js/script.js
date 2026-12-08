const promobtn = document.getElementById('promobtn');
const promopopup = document.getElementById('promopopup')
const fermer = document.getElementById('close__popup')

promobtn.addEventListener('click', openpopup)
fermer.addEventListener('click', openpopup)

function openpopup() {
    promopopup.classList.toggle('promopopup--open')
}