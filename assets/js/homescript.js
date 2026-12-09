const promobtn = document.getElementById('promobtn');
const promopopup = document.getElementById('promopopup')
const fermer = document.getElementById('close__popup')
const profiter = document.getElementById('profiter')
const menubtn = document.getElementById('menu__nav')
const menudonut = document.getElementById('menu-donuts')
const xmenu = document.getElementById('x')
function openpopup() {
    promopopup.classList.toggle('promopopup--open')
}
promobtn.addEventListener('click', openpopup)
fermer.addEventListener('click', openpopup)
profiter.addEventListener('click', openpopup)

menubtn.addEventListener('click', function () {
    menudonut.classList.toggle('menu-donuts--open')
})

xmenu.addEventListener('click', function() {
    menudonut.classList.toggle('menu-donuts--open')
} )