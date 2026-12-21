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
