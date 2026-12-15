const page = document.body.dataset.page;

// setting variable so header, footer, and cta can be found
const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");
const cta = document.querySelector("#cta");
const cards = document.querySelector("#cards")

//making array for product cards to include key details
const products = [
    {
        title: "Nokia 1011",
        description: "The Iconic Nokia Returns",
        price: 259.99,
        image: "img/NokiaCard.jpg",
        link: "Nokia1011.html"
    },
    {
        title: "Nokia Charger",
        description: "Don't Let it Die!",
        price: 39.99,
        image: "img/NokiaCharger.jpg",
        link: "NokiaCharger.html"
    },
    {
        title: "Nokia Phone Case",
        description: "Making the Brick an even Brickier Brick",
        price: 19.99,
        image: "img/NokiaCase.jpg",
        link: "NokiaCase.html"
    }
]


//making cta array for preset card
const ctaContent = {
    home: {
        heading: "Check Out our New Release!",
        text: "Online or visit us today.",
        buttonText: "View Gallery",
        link: "ShopPage.html"
    }
};

// setting the footer, header, and cta to be inner text to display properly in html
header.innerHTML = createHeader(page);
footer.innerHTML = createFooter();
// using if so js doesnt crash on pages im not using cta button
if(page === "home"){
cta.innerHTML = createCalltoAction(ctaContent[page]);
}
cards.innerHTML = createProductGallery(products);