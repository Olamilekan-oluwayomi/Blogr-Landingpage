// Select elements
const hamburgerBtn = document.querySelector(".header__btn");
const navMenu = document.querySelector(".navigation__list");
const iconOpen = document.querySelector(".icon-open");
const iconClose = document.querySelector(".icon-close");
const dropdownBtns = document.querySelectorAll(".navigation__link button");

// Toggle mobile menu
hamburgerBtn.addEventListener("click", () => {
  navMenu.classList.toggle("menu-open");
  hamburgerBtn.classList.toggle("active");
});

// Toggle dropdowns
dropdownBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const parentLi = btn.parentElement;
    parentLi.classList.toggle("active");
  });
});
