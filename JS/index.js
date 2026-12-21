// Задание 1

const btn = document.querySelector(".btn");
btn.classList.add("active");
console.log(btn.classList.contains("active"));
btn.classList.replace("active", "primary-btn");
btn.classList.remove("btn");
