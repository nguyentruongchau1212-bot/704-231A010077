// Bài 1 Carousel
let index = 0;
const slides = document.querySelector(".slides");
if (slides) {
  const total = slides.children.length;
  document.getElementById("next").onclick = () => {
    index = (index + 1) % total;
    slides.style.transform = `translateX(-${index * 100}%)`;
  };
  document.getElementById("prev").onclick = () => {
    index = (index - 1 + total) % total;
    slides.style.transform = `translateX(-${index * 100}%)`;
  };
  setInterval(() => document.getElementById("next").click(), 3000);
}

// Bài 2 ToDo
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const list = document.getElementById("todoList");
function render() {
  if (!list) return;
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    const div = document.createElement("div");
    div.innerHTML = `${t} <button onclick="del(${i})">Xóa</button>`;
    list.appendChild(div);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
if (document.getElementById("addTask")) {
  document.getElementById("addTask").onclick = () => {
    const v = taskInput.value.trim();
    if (v) tasks.push(v);
    render();
  };
}
function del(i){ tasks.splice(i,1); render(); }
render();

// Bài 3 Game
let secret = Math.floor(Math.random()*100)+1;
let count = 0;
if (document.getElementById("checkBtn")) {
  checkBtn.onclick = () => {
    const g = Number(guessInput.value);
    count++;
    if (g === secret) {
      result.textContent = "Đúng!";
      fireworks.style.display = "block";
    } else if (g > secret) result.textContent = "Quá cao";
    else result.textContent = "Quá thấp";
    countEl.textContent = "Số lần đoán: " + count;
  };
}
