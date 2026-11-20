
const navButton = document.querySelector("#ham-btn");
const navLinks = document.querySelector("#navBar");
const cardsContainer = document.querySelector("#cards");
const lastModified = document.lastModified;

navButton.addEventListener("click", () => {
    navButton.classList.toggle("show");
    navLinks.classList.toggle("show");
});

const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;

document.querySelector("#lastModified").textContent =
    `Last modified: ${lastModified}`;


async function getData() {
    cardsContainer.classList.add("loading");

    try {
        const response = await fetch("scripts/data.json");

        if (!response.ok) {
            throw new Error("Could not load business data");
        }

        const businesses = await response.json();
        const fragment = document.createDocumentFragment();

        businesses.slice(5).forEach((business, index) => {
            const card = document.createElement("article");
            card.classList.add("business-card");

            const image = document.createElement("img");
            image.src = business.image;
            image.alt = business.name;
            image.width = 410;
            image.height = 231;

            image.fetchPriority = index === 0 ? "high" : "auto";
            image.loading = index === 0 ? "eager" : "lazy";
        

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

            card.append(
                image,
                name,
                tagline,
                email,
                phone,
                website
            );

            fragment.appendChild(card);
        });

        cardsContainer.appendChild(fragment);

    } catch (error) {
        console.error("Error loading businesses:", error);

    } finally {
        cardsContainer.classList.remove("loading");
    }
}

getData();

