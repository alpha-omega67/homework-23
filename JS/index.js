// Задание 1

const btn = document.querySelector(".btn");
btn.classList.add("active");
console.log(btn.classList.contains("active"));
btn.classList.replace("active", "primary-btn");
btn.classList.remove("btn");

// Задание 2

const items = document.querySelectorAll(".item");

items.forEach((item) => {
  if (item.textContent === "JavaScript") {
    item.classList.add("active");
  } else if (item.textContent === "CSS") {
    item.classList.add("highlight");
  } else if (item.textContent === "Python") {
    item.remove();
  }
});

// Задание 3

const container = document.querySelector(".container");
const card = document.createElement("div");
card.classList.add("card");

const h2 = document.createElement("h2");
h2.textContent = "Frontend-разработка";

const p = document.createElement("p");
p.textContent = "Изучаем современные технологии";

const button = document.createElement("button");
button.textContent = "Подробнее";
button.classList.add("primary-btn");

card.append(h2, p, button);
container.append(card);
