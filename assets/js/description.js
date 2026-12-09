const products = [
    {
        id: "fraise",
        name: "Oh My Pops",
        prix: 4,
        image: "assets/img/6ff312f3-232f-404a-9d4c-9a58b6d463d8 (1).webp",
        taste: "Saveur Fraise",
        description: "Le Pop-Rose : un donut moelleux à souhait, nappé d’un glaçage à la fraise brillant et parsemé d’une pluie de vermicelles colorés. Aussi beau que gourmand, il met instantanément de la couleur dans votre pause sucrée."
    },
    {
        id: "chocolat",
        name: "Pop-Choco",
        prix: 4,
        image: "assets/img/chocolat.png",
        taste: "Saveur Chocolat",
        description: "Succombez à la gourmandise à l'état pur avec notre donut au chocolat et aux vermicelles arc-en-ciel. Sa pâte levée, moelleuse à souhait et dorée à point, est généreusement nappée d’un glaçage chocolat brillant avant d'être parsemée de vermicelles colorés croquants. Parfait pour le petit-déjeuner, le goûter ou une pause sucrée à tout moment de la journée."
    },
    {
        id: "myrtille",
        name: "Lilac Twist",
        prix: 4,
        image: "assets/img/myrtille.png",
        taste: "Saveur Myrtille",
        description: "Un tourbillon de douceur fruitée sur une brioche légère et fondante. Son glaçage violet intense à la myrtille, mêlé de filets blancs crémeux et de vermicelles pastel croquants, allie moelleux et croquant — idéal avec un café ou un chocolat chaud."
    },
    {
        id: "caramel",
        name: "Cara-Pop",
        prix: 4,
        image: "assets/img/caramel.png",
        taste: "Saveur Caramel",
        description: "Un concentré de douceur caramélisée et de croquant sur un cœur tendre et aérien. Nappé d'un glaçage au caramel velouté, relevé de traits caramélisés, d'éclats de biscuits sablés et de morceaux concassés, il accompagne à merveille un espresso, un latte ou un chocolat chaud."
    },
    {

        id: "boite-exclusive",
        name: "Pop-Box",
        prix: 28,
        image: "assets/img/boite-exclusive.png",
        taste: "Les 6 Exotiques",
        description: "Six donuts artisanaux aux saveurs variées réunis dans un coffret cadeau raffiné. Du glaçage cosmique pailleté et du chocolat noir à l'or jusqu'au citron meringué, s'mores grillé, rose-pistache et fruits rouges, c'est le choix idéal pour offrir, fêter ou partager."
    },
    {
        id: "pistache",
        name: "Pop-Shrek",
        prix: 4,
        image: "assets/img/pistache.png",
        taste: "Saveur Pistache",
        description: "L’alliance délicate de la pistache, du sésame et de l’amande sur une pâte tendre et aérienne.Son glaçage pistache aux filets blancs, saupoudré de poudre verte, de sésame et d'amandes effilées, offre un croquant subtil — parfait avec un thé, un latte ou un café doux."
    },
    {
        id: "oreo",
        name: "Pop-Oreo",
        prix: 4,
        image: "assets/img/oreo.png",
        taste: "Saveur Oreo",
        description: "Le mariage gourmand du glaçage blanc crémeux, du chocolat fondant et des éclats d'Oreo croquants. Sur une pâte légère et moelleuse, chaque bouchée mêle douceur vanillée, chocolat onctueux et biscuit cacaoté l'allié idéal d'un café, d'un latte ou d'un chocolat chaud."
    },
    {
        id: "boite",
        name: "Six-box",
        prix: 20,
        image: "assets/img/boite.png",
        taste: "Les 6 Saveurs",
        description: "Six donuts moelleux aux saveurs variées réunis dans un coffret généreux et festif. Des classiques chocolatés ou colorés aux accords plus audacieux (matcha-sésame-amandes, myrtille pastel, caramel biscuité, crème-chocolat aux éclats cacaotés), c'est l'assortiment idéal pour offrir, célébrer ou partager."
    }
];

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const product = products.find((item) => item.id === id);

if (product) {
    document.querySelector(".product__name").textContent = product.name;
    document.querySelector(".product").src = product.image;
    document.querySelector(".texte").textContent = product.description;
    document.querySelector(".product__taste").textContent = product.taste;
    document.querySelector(".product__price").textContent = `${product.prix}€`;
}
