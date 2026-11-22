
const spotlightContainer = document.querySelector("#spotlight-cards");

async function getSpotlight() {
    try {
        const response = await fetch("scripts/data.json");

        if (!response.ok) {
            throw new Error("Could not load spotlight data");
        }

        const businesses = await response.json();

        

        const eligibleBusinesses = businesses.filter(business =>
            business.membershipLevel === "Gold"||
            business.membershipLevel === "Silver"||
            business.membershipLevel === "Bronze"

        );

        //console.table(eligibleBusinesses.map(business => ({
            //name: business.name,
            //membership: business.membershipLevel
        //})));

        const randomCount = Math.floor(Math.random() * 2) + 2;

        const shuffledBusinesses = eligibleBusinesses.sort(
            () => Math.random() - 0.5
        );

        const selectedBusinesses = shuffledBusinesses.slice(0, randomCount);

        const fragment = document.createDocumentFragment();

        selectedBusinesses.forEach(business => {
            const card = document.createElement("article");
            card.classList.add("business-card", "spotlight-card");
            card.classList.add(business.membershipLevel.toLowerCase());

            const image = document.createElement("img");
            image.src = business.image;
            image.alt = business.name;
            image.width = 410;
            image.height = 231;
            image.loading = "lazy";

            const membership = document.createElement("span");
            membership.classList.add(
                "membership-label",
                business.membershipLevel.toLowerCase()
            );
            membership.textContent = `${business.membershipLevel} Member`;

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

            card.append(image, membership, name, tagline, email, phone, website);
            fragment.appendChild(card);
        });

        spotlightContainer.appendChild(fragment);

    } catch (error) {
        console.error("Error loading spotlight:", error);
    }
}

getSpotlight();
