const promobtn = document.getElementById('promobtn');
const promopopup = document.getElementById('promopopup')
const profiter = document.getElementById('profiter')
const fermer = document.getElementById('close__popup')

profiter.addEventListener('click', openpopup)
promobtn.addEventListener('click', openpopup)
fermer.addEventListener('click', openpopup)

function openpopup() {
    promopopup.classList.toggle('promopopup--open')
}

