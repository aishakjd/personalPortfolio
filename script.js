// Dropdown
const logoBtn = document.getElementById("logoBtn");
const menu = document.getElementById("menu");
const selectedPerson = document.getElementById("selectedPerson");
const avatarImg = document.getElementById("personAvatar");

// Project items
const projects = document.querySelectorAll(".project");

// Avatar images
const avatars = {
  "Madiyar": "assets/madiyar.png",
  "Aisha": "assets/avatarAisha.jpg",
  "Agadil": "assets/agadil.png",
  "Zharas": "assets/zharas.png"
};

// MENU TOGGLE
logoBtn.addEventListener("click", () => {
  menu.classList.toggle("show");
});

// CLOSE MENU WHEN CLICKING OUTSIDE
document.addEventListener("click", e => {
  if (!menu.contains(e.target) && !logoBtn.contains(e.target)) {
    menu.classList.remove("show");
  }
});

// MENU ITEM CLICK
menu.querySelectorAll(".item").forEach(item => {
  item.onclick = () => handleSelect(item.dataset.person);
});

// HANDLE SELECTION
function handleSelect(person) {
  selectedPerson.textContent = person;
  changeAvatar(person);
  filterByPerson(person);
  menu.classList.remove("show");
}

// FILTER PROJECTS BASED ON PERSON
function filterByPerson(person) {
  projects.forEach(p => {
    const owners = p.dataset.persons.split(",");
    p.style.display = owners.includes(person) ? "" : "none";
  });
}

// CHANGE AVATAR
function changeAvatar(person) {
  avatarImg.src = avatars[person];
}

// 🔥 INITIAL LOAD — SHOW ONLY MADIYAR
handleSelect("Madiyar");