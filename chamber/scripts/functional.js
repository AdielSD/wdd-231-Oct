
const navButton = document.querySelector("#ham-btn");
const navLinks = document.querySelector("#navBar");
const cardsContainer = document.querySelector("#cards");

navButton.addEventListener("click", () => {
    navButton.classList.toggle("show");
    navLinks.classList.toggle("show");
});

const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;

const lastModified = document.lastModified;
document.querySelector("#lastModified").textContent += lastModified;

async function getData() {
    const response = await fetch("scripts/data.json");
    const businesses = await response.json();

    businesses.forEach((business) => {
        const card = document.createElement("article");
        card.classList.add("business-card");

        const image = document.createElement("img");
        image.src = business.image;
        image.alt = business.name;

        const name = document.createElement("h2");
        name.textContent = business.name;

        const tagline = document.createElement("p");
        tagline.textContent = business.tagline;

        const email = document.createElement("p");
        email.textContent = business.email;

        const phone = document.createElement("p");
        phone.textContent = business.phone;

        const website = document.createElement("a");
        website.href = business.website;
        website.textContent = "Visit Website";
        website.target = "_blank";
        website.rel = "noopener noreferrer";

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(tagline);
        card.appendChild(email);
        card.appendChild(phone);
        card.appendChild(website);

        cardsContainer.appendChild(card);
    });
}

getData();
