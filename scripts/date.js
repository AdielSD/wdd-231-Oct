const navButton = document.querySelector("#ham-btn");
const navLinks= document.querySelector("#nav-bar");

navButton.addEventListener('click', () => {
    navButton.classList.toggle('show');
    navLinks.classList.toggle('show');
});

//Get the current year

const currentYear = new Date().getFullYear();

document.querySelector("#currentyear").textContent = currentYear;

//Last modified Date

const lastModified = document.lastModified;

document.querySelector("#lastModified").textContent += lastModified;