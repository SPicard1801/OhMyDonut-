const triggers = document.querySelectorAll('.menu-trigger'),
    activeClass = 'active';
triggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
        e.currentTarget.classList.toggle(activeClass);
    });
});


const filterBtn = document.getElementById('menu02');
const filterMenu = document.querySelectorAll('.filter__menu');
filterBtn.addEventListener('click', () => {
    filterMenu.forEach((menu) => {
        menu.classList.toggle('nodisplay');
        menu.classList.toggle('left');
    });
});

const searchIcon = document.getElementById('search-icon');
searchIcon.addEventListener('click', function () {
    searchInput.classList.toggle('nodisplay');
    searchInput.classList.toggle('right');
});

const searchInput = document.getElementById('searchBar');
const cards = document.querySelectorAll('.product__container');
const filterPack = document.getElementById('filter-pack');

let onlyPacks = false;

function updateProducts() {
    cards.forEach(card => {
        const flavour = card.querySelector('img').src
            .replace(/^.*[\\\/]/, '')
            .replace(/\.png$/i, '')
            .toLowerCase();
        const matchSearch = flavour.includes(searchInput.value.toLowerCase().trim());
        const matchPack = !onlyPacks || card.classList.contains('boite');
        const show = matchSearch && matchPack;
        if (!show && !card.classList.contains('nodisplay')) {
            card.classList.add('is-hiding');
            setTimeout(() => {
                if (card.classList.contains('is-hiding')) {
                    card.classList.add('nodisplay');
                    card.classList.remove('is-hiding');
                }
            }, 300);
        }
        if (show && card.classList.contains('nodisplay')) {
            card.classList.remove('nodisplay');
            card.classList.add('is-showing');
            setTimeout(() => {
                card.classList.remove('is-showing');
            }, 300);
        }
    });
}

searchInput.addEventListener('input', updateProducts);
filterPack.addEventListener('click', () => {
    onlyPacks = !onlyPacks;
    filterPack.classList.toggle('filter__pack--clicked');
    updateProducts();
});

const upArrow = document.getElementById('up-arrow');
const productsList = document.querySelector('.products');
let ascending = true;
const filterPrice = document.getElementById('filter-price');
filterPrice.addEventListener('click', () => {
    const cards = [...productsList.querySelectorAll('.product__container')];
    cards
        .sort((a, b) => ascending
            ? Number(a.dataset.price) - Number(b.dataset.price)
            : Number(b.dataset.price) - Number(a.dataset.price))
        .forEach((card) => productsList.appendChild(card));
    ascending = !ascending;
    upArrow.classList.toggle('rotate');
});

const description = document.querySelectorAll('.product')
description.forEach((product) => {
    product.addEventListener('click', function () {
        const id = product.src.replace(/^.*[\\\/]/, '').replace(/\.png$/i, '');
        window.location.href = `description.html?id=${id}`
    })
});