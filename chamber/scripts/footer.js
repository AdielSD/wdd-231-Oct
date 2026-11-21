const navButton = document.querySelector("#ham-btn");
const navLinks = document.querySelector("#navBar");
const lastModified = document.lastModified;

navButton.addEventListener("click", () => {
    navButton.classList.toggle("show");
    navLinks.classList.toggle("show");
});

const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;

document.querySelector("#lastModified").textContent =
    `Last modified: ${lastModified}`;
