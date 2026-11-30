const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Yangi vazifa qo'shish
function addTask() {
    const text = inputBox.value.trim();
    if (text === "") {
        alert("Iltimos, vazifani yozing!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = text;

    // O'chirish belgisi (×)
    const span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    listContainer.appendChild(li);
    inputBox.value = "";
    saveData();
}

// Enter bosilganda ham qo'shish
inputBox.addEventListener("keydown", function (e) {
    if (e.key === "Enter") addTask();
});

// Vazifani bosganda checked qilish yoki × bosganda o'chirish
listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
});

// Ma'lumotlarni brauzerda saqlash
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

// Sahifa ochilganda saqlangan vazifalarni ko'rsatish
function showTasks() {
    listContainer.innerHTML = localStorage.getItem("data") || "";
}
showTasks();