const page = document.body.dataset.page;

// setting variable so header, footer, and cta can be found
const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");
const cta = document.querySelector("#cta");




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
cta.innerHTML = createCalltoAction(ctaContent[page]);