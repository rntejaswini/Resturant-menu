const dishes = [
  {
    name: "Vangi Bath",
    category: "Ricebaths",
    price: 30,
    img: "./Vangi bath.jpeg",
    desc: "A spicy rice dish made with brinjal and flavorful masala powder."
  },
  {
    name: "BisiBele Bath",
    category: "Ricebaths",
    price: 40,
    img: "./BisiBele bath.jpeg",
    desc: "Traditional Karnataka-style rice and lentil dish with aromatic spices."
  },
  {
    name: "Capsicum Bath",
    category: "Ricebaths",
    price: 60,
    img: "./Capsicum bath.jpg",
    desc: "Colorful rice with capsicum, onions, and aromatic spices."
  },
  {
    name: "Cup Cake",
    category: "Desserts",
    price: 10,
    img: "./CupCake.jpeg",
    desc: "Soft, moist, and sweet cupcakes topped with buttercream frosting."
  },
  {
    name: "Oreos",
    category: "Cookies",
    price: 100,
    img: "./Oreos.jpeg",
    desc: "Classic chocolate cookies with a creamy vanilla filling."
  },
  {
    name: "Oats Upma",
    category: "Upma",
    price: 88,
    img: "./Oats Upma.jpg",
    desc: "Healthy oats cooked with veggies, mustard seeds, and curry leaves."
  },
  {
    name: "Mango Juice",
    category: "Juices",
    price: 80,
    img: "./Mango Juice.jpg",
    desc: "Fresh mango pulp blended with chilled milk and sugar."
  }
];

// Render Menu
const menu = document.getElementById("menu");

function renderMenu(dishList) {
  menu.innerHTML = "";
  dishList.forEach(dish => {
    const card = document.createElement("div");
    card.className = "dish-card";
    card.innerHTML = `
      <img src="${dish.img}" alt="${dish.name}">
      <h3>${dish.name}</h3>
      <p>₹${dish.price}</p>
      <button onclick="showDetails('${dish.name}')">View</button>
      <button onclick="addFavorite('${dish.name}')">❤️ Favorite</button>
    `;
    menu.appendChild(card);
  });
}

renderMenu(dishes);

// Search functionality
document.getElementById("searchBox").addEventListener("keyup", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = dishes.filter(d => d.name.toLowerCase().includes(query));
  renderMenu(filtered);
});

// Dish details popup
const modal = document.getElementById("dishModal");
const closeBtn = document.querySelector(".close");

function showDetails(name) {
  const dish = dishes.find(d => d.name === name);
  document.getElementById("modalImg").src = dish.img;
  document.getElementById("modalTitle").innerText = dish.name;
  document.getElementById("modalDesc").innerText = dish.desc;
  document.getElementById("modalPrice").innerText = dish.price;
  modal.style.display = "block";
}

closeBtn.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// Add to favorites
function addFavorite(name) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  if (!favorites.includes(name)) {
    favorites.push(name);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert(`${name} added to your favorites! ❤️`);
  } else {
    alert(`${name} is already in your favorites!`);
  }
}
