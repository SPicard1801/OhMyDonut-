const promobtn = document.getElementById('promobtn');
const promopopup = document.getElementById('promopopup')
const profiter = document.getElementById('profiter')

profiter.addEventListener('click', openpopup)
promobtn.addEventListener('click', openpopup)

function openpopup() {
    promopopup.classList.toggle('promopopup--open')
}