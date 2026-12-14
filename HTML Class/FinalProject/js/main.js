const page = document.body.dataset.page;

// setting variable so header and footer can be found
const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");


// setting the footer and header to be inner text to display properly in html
header.innerHTML = createHeader(page);
footer.innerHTML = createFooter();