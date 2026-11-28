import { courses } from "./courses.js";

const courseContainer = document.querySelector("#course-container");
const dialogClose = document.querySelector('#course-details button')
const courseInfo = document.querySelector('#course-details');

courseContainer.addEventListener("click", () => courseInfo.showModal());

dialogClose.addEventListener("click", () => courseInfo.close());

//function through course info

function addInfo (courses) {
    courseContainer.innerHTML = `
    <h3>${courses.subject} ${course.number}</h3> `;
}







