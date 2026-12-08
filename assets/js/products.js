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
searchIcon.addEventListener('click', function() {
    searchInput.classList.toggle('nodisplay');
    searchInput.classList.toggle('right');
});

const searchInput = document.getElementById('searchBar');
const cards = document.querySelectorAll('.product__container');
searchInput.addEventListener('input', function(e) {
    let currentValue = e.target.value.toLowerCase().trim();
    cards.forEach(card => {
        const flavour = card.querySelector('img').src
            .replace(/^.*[\\\/]/, '')
            .replace(/\.png$/i, '')
            .toLowerCase();
        const match = flavour.includes(currentValue);
        card.classList.toggle('nodisplay', !match);
    });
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

const filterPack = document.getElementById('filter-pack');
const donuts = document.querySelectorAll('.donut');
filterPack.addEventListener('click', function() {
    filterPack.classList.toggle('filter__pack--clicked');
    donuts.forEach((donut) => {
        donut.classList.toggle('nodisplay');
    });
});

const description = document.querySelectorAll('.product')
description.forEach((product) => {
    product.addEventListener('click',function(){
        const id = product.src.replace(/^.*[\\\/]/, '').replace(/\.png$/i, '');
        window.location.href = `description.html?id=${id}`
    })
});