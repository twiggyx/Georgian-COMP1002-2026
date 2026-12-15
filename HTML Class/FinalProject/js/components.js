// create a variable to hold the site name
const siteName = "The Next Big Thing: Nokia 1011";

// create nav bar links
const navBarLinks = [
  { name: "Home", href: "HomePage.html" },
  { name: "About", href: "AboutUs.html" },
  { name: "Contact", href: "ContactUs.html" },
  { name: "Shop", href: "ShopPage.html" },];
// create header function to create the header and nav bar
  function createHeader(currentPage){
    const links = navBarLinks.map((link) => {
        return `<li><a href="${link.href}">${link.name}</a></li>`;
    })
  .join("");
//pushing this specific code to actual html showup
  return `
  <h1>${siteName}</h1>
  <nav>
  <ul>${links}</ul>
  </nav>`;
}

//create footer function for global footers
function createFooter() {
    return `
        <p>&copy; 2026 ${siteName}.</p>
        <p>All rights reserved.</p>
    `;
}

//creating a cta function for main page button
function createCalltoAction(content){
  return`
  <h2>${content.heading}</h2>
  <p>${content.text}</p>
  <a class = "cta-button" href = "${content.link}"> ${content.buttonText}</a>`;
}

//creating my card function for product gallery
function createCard(item){
  return `
  <article class="card">
  <img src ="${item.image}" alt="${item.title}">
  <h3>${item.title}</h3>
  <p>${item.description}</p>
  <p>${item.price}</p>
  <a class = "buyButtons" href=${item.link}>Buy Now</a>
  </article>
  `;
}

function createProductGallery(products){
  const cards = products
  .map(product => createCard(product))
  .join("");
  return cards;
}

