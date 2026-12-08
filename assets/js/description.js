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



const product = document.querySelector(".donuts");
product.src = chocolat;

const description = document.querySelector(".texte");
description.textContent = 'Succombez à la gourmandise à l'état pur avec notre donut au chocolat et aux vermicelles arc - en - ciel.Sa pâte levée, moelleuse à souhait et dorée à point, est généreusement nappée d’un glaçage chocolat brillant avant d'être parsemée de vermicelles colorés croquants. Parfait pour le petit-déjeuner, le goûter ou une pause sucrée à tout moment de la journée.'

const products = [
    {
        id:"myrtille",
        name:"Donut Myrtille",
        saveur:"Saveur Myrtille",
        prix:4,
        image:"assets/img/myrtille.png",
        description:"Plongez dans un tourbillon de douceur fruitée.Préparé avec soin pour offrir une texture légère et fondante en bouche, ce donut a la myrtille se pare d'un glaçage violet intense infusé aux notes de myrtille sauvage et de fruits des bois. Sa finition gourmande mêle de fins filets de glaçage blanc crémeux à une touche festive de vermicelles et billes croquantes aux tons pastel (lilas, rose, bleu ciel et blanc). Un équilibre irrésistible entre le moelleux de la brioche et le croquant du décor, à déguster accompagné d'un café ou d'un chocolat chaud."
    },
];

[
    {
        id:"chocolat",
        name:"Donut Chocolat",
        saveur:"Saveur Chocolat",
        prix:4,
        image:"assets/img/chocolat.png",
        description:"Succombez à la gourmandise à l'état pur avec notre donut au chocolat et aux vermicelles arc-en-ciel. Sa pâte levée, moelleuse à souhait et dorée à point, est généreusement nappée d’un glaçage chocolat brillant avant d'être parsemée de vermicelles colorés croquants. Parfait pour le petit-déjeuner, le goûter ou une pause sucrée à tout moment de la journée."
    },
];

[
    {
        id:"caramel",
        name:"Donut Caramel",
        saveur:"Saveur Caramel",
        prix:4,
        image:"assets/img/caramel.png",
        description:"Un concentré de douceur caramélisée et de croquant.Façonné pour offrir un cœur tendre et aérien, ce donut est généreusement nappé d’un glaçage au caramel doux et velouté. Il est ensuite sublimé par des traits de caramel plus soutenu et une pluie d'éclats de biscuits sablés ainsi que de petits morceaux concassés qui apportent du relief à chaque bouchée. Idéal pour accompagner un espresso, un latte ou un chocolat chaud."
    },
];

[
    {
        id:"boite-exclusive",
        name:"Boite exclusivité",
        saveur:"Saveur Tout",
        prix:28,
        image:"assets/img/boite-exclusive.png",
        description:"Six créations artisanales réunies dans un coffret cadeau raffiné.Conçu pour surprendre les yeux autant que les papilles, cet assortiment de six donuts marie des recettes fruitées, chocolatées, florales et acidulées. Chaque pièce est travaillée avec soin : du glaçage cosmique pailleté au chocolat noir rehaussé d'or, en passant par la fraîcheur du citron meringué, la douceur s'mores à la guimauve grillée, la délicatesse rose-pistache et l'accord éclatant des fruits rouges. L'option idéale pour un cadeau gourmand, un événement ou une dégustation à plusieurs."
    },
];

[
    {
        id:"pistache",
        name:"Donut Pistache",
        saveur:"Saveur Pistache",
        prix:4,
        image:"assets/img/pistache.png",
        description:"L’alliance délicate de Pistache, de sésame et d’amande. Préparé pour offrir une texture tendre et aérienne, ce donut se pare d'un glaçage vert lumineux aux notes de pistache, rehaussé de filets blancs et d'un saupoudrage de poudre verte. Il est agrémenté de graines de sésame claires et d'amandes effilées qui apportent un croquant subtil et équilibré à chaque bouchée. Idéal pour accompagner un thé, un matcha latte ou un café doux."
    },
];

[
    {
        id:"oreo",
        name:"Donut Oreo",
        saveur:"Saveur Oreo",
        prix:4,
        image:"assets/img/oreo.png",
        description:"Un contraste gourmand entre glaçage crémeux, chocolat fondant et oreo croquant. Façonné pour offrir une texture légère et moelleuse, ce donut est généreusement nappé d’un glaçage blanc doux et lisse. Il se pare ensuite de filets de chocolat onctueux et d'une pluie de morceaux et d'éclats de biscuits cacaotés à cœur clair qui apportent du croquant et de la gourmandise à chaque bouchée. Parfait pour accompagner un café, un latte ou un chocolat chaud."
    },
];

[
    {
        id:"boite",
        name:"Six donuts",
        saveur:"Saveur tout",
        prix:4,
        image:"assets/img/boite.png",
        description:"Six donuts signatures réunis dans un coffret généreux et festif. Conçu pour satisfaire tous les amateurs de douceurs, cet assortiment de six donuts marie des recettes fruitées, chocolatées, caramélisées, végétales et acidulées-sucrées. De la gourmandise classique du chocolat et du glaçage rose aux vermicelles colorés jusqu'aux associations plus audacieuses comme le matcha-sésame-amandes, la myrtille pastel, le caramel biscuité et le duo crème-chocolat aux éclats cacaotés, chaque bouchée offre une texture moelleuse et des finitions soignées. Parfait pour un cadeau, un événement ou une dégustation à plusieurs."
    },
];

const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const product = products.find(p => p.id === id);
if (product) {
    document.querySelector(".titre").textContent = product.name;
    document.querySelector(".donuts").src = product.image;
    document.querySelector(".texte").textContent = product.description
}
