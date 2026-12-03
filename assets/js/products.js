const triggers = document.querySelectorAll('.menu-trigger'),
    activeClass = 'active';
triggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
        e.currentTarget.classList.toggle(activeClass);
    });
});

const addtocartBtns = document.querySelectorAll('.product__button');
addtocartBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const button = e.currentTarget;
        button.disabled = true;
        button.classList.add('added');
        button.textContent = 'Ajouté !';
        const rect = button.getBoundingClientRect();
        confetti({
            particleCount: 80,
            spread: 70,
            origin: {
                x: (rect.left + rect.width / 2) / window.innerWidth,
                y: (rect.top + rect.height / 2) / window.innerHeight
            },
            colors: ['#e19aa6', '#faf0ea', '#301509'],
            startVelocity: 35,
            gravity: 0.9,
            ticks: 150,
            scalar: 0.9
        });
        setTimeout(() => {
            button.classList.remove('added');
            button.textContent = 'Ajouter au panier';
            button.disabled = false;
        }, 1200);
    });
});

const productImg = document.querySelectorAll('.product');
productImg.forEach((img) => {
    img.addEventListener('click', function() {
        window.location.href = "../../poprose.html";
    })
})