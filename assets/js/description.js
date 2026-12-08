const chocolat = "assets/img/chocolat.png"
const myrtille = "assets/img/myrtille.png"
const caramel = "assets/img/caramel.png"
const boiteexclu = "assets/img/boite-exclusive.png"
const pistache = "assets/img/pistache.png"
const oreo = "assets/img/oreo.png"
const sixdonuts = "assets/img/boite.png"

const urlParams = new URLSearchParams(window.location.search);
const donuts = urlParams.get('donuts');

console.log(donuts);


const products = [
    {
        id: "fraise",
        name: "Oh my Pops",
        prix: 4,
        image: "assets/img/6ff312f3-232f-404a-9d4c-9a58b6d463d8 (1).webp",
        description: "Le Pop-Rose : un donut moelleux à souhait, nappé d’un glaçage à la fraise brillant et parsemé d’une pluie de vermicelles colorés. Aussi beau que gourmand, il met instantanément de la couleur dans votre pause sucrée."
    },
    {
        id: "chocolat",
        name: "Pop-Choco",
        prix: 4,
        image: "assets/img/chocolat.png",
        description: "Succombez à la gourmandise à l'état pur avec notre donut au chocolat et aux vermicelles arc-en-ciel. Sa pâte levée, moelleuse à souhait et dorée à point, est généreusement nappée d’un glaçage chocolat brillant avant d'être parsemée de vermicelles colorés croquants. Parfait pour le petit-déjeuner, le goûter ou une pause sucrée à tout moment de la journée."
    },
    {
        id: "myrtille",
        name: "Lilac Twist",
        prix: 4,
        image: "assets/img/myrtille.png",
        description: "Un tourbillon de douceur fruitée sur une brioche légère et fondante. Son glaçage violet intense à la myrtille, mêlé de filets blancs crémeux et de vermicelles pastel croquants, allie moelleux et croquant — idéal avec un café ou un chocolat chaud."
    },
    {
        id: "caramel",
        name: "Caramel Pop",
        prix: 4,
        image: "assets/img/caramel.png",
        description: "Un concentré de douceur caramélisée et de croquant sur un cœur tendre et aérien. Nappé d'un glaçage au caramel velouté, relevé de traits caramélisés, d'éclats de biscuits sablés et de morceaux concassés, il accompagne à merveille un espresso, un latte ou un chocolat chaud."
    },
    {

        id: "boite-exclusive",
        name: "Pop-Box",
        prix: 28,
        image: "assets/img/boite-exclusive.png",
        description: "Six donuts artisanaux aux saveurs variées réunis dans un coffret cadeau raffiné. Du glaçage cosmique pailleté et du chocolat noir à l'or jusqu'au citron meringué, s'mores grillé, rose-pistache et fruits rouges, c'est le choix idéal pour offrir, fêter ou partager."
    },
    {
        id: "pistache",
        name: "Pop-Sherk",
        prix: 4,
        image: "assets/img/pistache.png",
        description: "L’alliance délicate de la pistache, du sésame et de l’amande sur une pâte tendre et aérienne.Son glaçage pistache aux filets blancs, saupoudré de poudre verte, de sésame et d'amandes effilées, offre un croquant subtil — parfait avec un thé, un latte ou un café doux."
    },
    {
        id: "oreo",
        name: "Pop-Oreo",
        prix: 4,
        image: "assets/img/oreo.png",
        description: "Le mariage gourmand du glaçage blanc crémeux, du chocolat fondant et des éclats d'Oreo croquants. Sur une pâte légère et moelleuse, chaque bouchée mêle douceur vanillée, chocolat onctueux et biscuit cacaoté l'allié idéal d'un café, d'un latte ou d'un chocolat chaud."
    },
    {
        id: "boite",
        name: "Six-box",
        prix: 20,
        image: "assets/img/boite.png",
        description: "Six donuts moelleux aux saveurs variées réunis dans un coffret généreux et festif. Des classiques chocolatés ou colorés aux accords plus audacieux (matcha-sésame-amandes, myrtille pastel, caramel biscuité, crème-chocolat aux éclats cacaotés), c'est l'assortiment idéal pour offrir, célébrer ou partager."
    }
];

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const product = products.find((item) => item.id === id);

if (product) {
    document.querySelector(".titre").textContent = product.name;
    document.querySelector(".donuts").src = product.image;
    document.querySelector(".texte").textContent = product.description;
    document.querySelector(".prix").textContent = `${product.prix}€`;
}


const addtocartBtns = document.querySelectorAll('.product__button');
const counter = document.querySelector(".navbar__counter");
let count = Number(localStorage.getItem('counter')) || 0;
if (counter && count > 0) {
    counter.classList.remove('nodisplay');
    counter.textContent = count;
}
addtocartBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const button = e.currentTarget;
        const product = button.closest('.product__container');
        const item = {
            nom: product.querySelector('.product__name').textContent.trim(),
            prix: Number(product.querySelector('.product__price').textContent.replace(/[^\d,.-]/g, '').replace(',', '.')),
            saveur: product.querySelector('.product__taste').textContent.trim(),
            image: product.querySelector('.product').src.replace(/^.*[\\\/]/, ''),
            quantite: 1
        };
        const items = JSON.parse(localStorage.getItem('items') || '[]');
        let produitExiste = false;
        for (let i = 0; i < items.length; i++) {
            if (items[i].nom === item.nom) {
                items[i].quantite++;
                produitExiste = true;
            }
        }
        if (produitExiste === false) {
            items.push(item);
        }
        localStorage.setItem('items', JSON.stringify(items));
        if (count === 0) {
            counter.classList.remove('nodisplay');
        }
        count++
        counter.textContent = count
        localStorage.setItem('counter', count)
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

