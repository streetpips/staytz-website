/* ============================================
   StayTZ — app.js
   ============================================ */

/* ---- Hotel Data ---- */
const hotels = [
  {
    id: 1,
    name: "Serena Hotel Dar es Salaam",
    location: "Dar es Salaam · City Center",
    price: "TZS 320,000",
    stars: 5,
    tag: "Popular",
    badge: "City Center",
    rating: 9.2,
    categories: ["city"],
    img: null,
    emoji: "🏙️",
  },
  {
    id: 2,
    name: "Zanzibar Beach Resort",
    location: "Zanzibar · Nungwi Beach",
    price: "TZS 480,000",
    stars: 5,
    tag: "Beachfront",
    badge: "Beachfront",
    rating: 9.5,
    categories: ["beachfront", "romantic"],
    img: null,
    emoji: "🏖️",
  },
  {
    id: 3,
    name: "Mount Meru Hotel",
    location: "Arusha · Near Kilimanjaro",
    price: "TZS 210,000",
    stars: 4,
    tag: "Safari Gateway",
    badge: "Safari",
    rating: 8.8,
    categories: ["safari"],
    img: null,
    emoji: "🏔️",
  },
  {
    id: 4,
    name: "Hyatt Regency Dar",
    location: "Dar es Salaam · Masaki",
    price: "TZS 550,000",
    stars: 5,
    tag: "Luxury",
    badge: "Luxury",
    rating: 9.4,
    categories: ["luxury", "city"],
    img: null,
    emoji: "✨",
  },
  {
    id: 5,
    name: "Manta Resort Pemba",
    location: "Pemba Island · Pemba Channel",
    price: "TZS 890,000",
    stars: 5,
    tag: "Unique Stay",
    badge: "Luxury",
    rating: 9.7,
    categories: ["luxury", "beachfront", "romantic"],
    img: null,
    emoji: "🤿",
  },
  {
    id: 6,
    name: "Kilimanjaro Hotel",
    location: "Dar es Salaam · Kivukoni",
    price: "TZS 180,000",
    stars: 3,
    tag: "Best Value",
    badge: "Budget",
    rating: 8.1,
    categories: ["budget", "city"],
    img: null,
    emoji: "🌅",
  },
  {
    id: 7,
    name: "Ras Nungwi Beach Hotel",
    location: "Zanzibar · Ras Nungwi",
    price: "TZS 420,000",
    stars: 4,
    tag: "Family Pick",
    badge: "Family",
    rating: 8.9,
    categories: ["beachfront", "family"],
    img: null,
    emoji: "🌴",
  },
  {
    id: 8,
    name: "Kibo Palace Hotel",
    location: "Arusha · Town Center",
    price: "TZS 245,000",
    stars: 4,
    tag: "Safari Base",
    badge: "Safari",
    rating: 8.5,
    categories: ["safari", "city"],
    img: null,
    emoji: "🦁",
  },
  {
    id: 9,
    name: "White Sand Luxury Villas",
    location: "Zanzibar · Kiwengwa",
    price: "TZS 760,000",
    stars: 5,
    tag: "Romantic",
    badge: "Romantic",
    rating: 9.6,
    categories: ["romantic", "luxury", "beachfront"],
    img: null,
    emoji: "💑",
  },
];

/* ---- State ---- */
let activeFilter = "all";
let searchQuery = "";

/* ---- Build Star String ---- */
function buildStars(count) {
  return "★".repeat(count) + "☆".repeat(5 - count);
}

/* ---- Render Hotels ---- */
function renderHotels() {
  const container = document.getElementById("hotelContainer");
  const noResults = document.getElementById("noResults");

  // Filter by category
  let filtered = hotels.filter((h) => {
    const matchFilter = activeFilter === "all" || h.categories.includes(activeFilter);
    const matchSearch =
      searchQuery === "" ||
      h.name.toLowerCase().includes(searchQuery) ||
      h.location.toLowerCase().includes(searchQuery);
    return matchFilter && matchSearch;
  });

  container.innerHTML = "";

  if (filtered.length === 0) {
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  filtered.forEach((hotel) => {
    const card = document.createElement("div");
    card.className = "hotel-card";
    card.setAttribute("data-id", hotel.id);

    const imgHtml = hotel.img
      ? `<img class="hotel-card-img" src="${hotel.img}" alt="${hotel.name}">`
      : `<div class="hotel-card-img-placeholder">${hotel.emoji}</div>`;

    card.innerHTML = `
      ${imgHtml}
      <div class="hotel-card-body">
        <div class="hotel-card-top">
          <div class="hotel-card-name">${hotel.name}</div>
          <div class="hotel-card-stars">${buildStars(hotel.stars)}</div>
        </div>
        <div class="hotel-card-loc">📍 ${hotel.location}</div>
        <div class="hotel-card-footer">
          <div>
            <div class="hotel-card-price">
              ${hotel.price}
              <span class="per-night">/ night</span>
            </div>
          </div>
          <div class="hotel-card-meta">
            <span class="hotel-badge">${hotel.tag}</span>
            <div class="hotel-rating">
              <div class="rating-dot"></div>
              ${hotel.rating.toFixed(1)}
            </div>
          </div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => handleCardClick(hotel));
    container.appendChild(card);
  });
}

/* ---- Card Click (extend as needed) ---- */
function handleCardClick(hotel) {
  console.log("Hotel clicked:", hotel);
  // TODO: Navigate to hotel detail page
  // e.g. window.location.href = `/hotel/${hotel.id}`;
}

/* ---- Filter Tags ---- */
function initFilterTags() {
  const tags = document.querySelectorAll(".tag");
  tags.forEach((tag) => {
    tag.addEventListener("click", () => {
      tags.forEach((t) => t.classList.remove("active"));
      tag.classList.add("active");
      activeFilter = tag.getAttribute("data-filter");
      renderHotels();
    });
  });
}
// Get elements
const modal = document.getElementById("signupModal");
const btn = document.getElementById("signupBtn"); // Make sure your button has this ID!
const span = document.getElementsByClassName("close-btn")[0];

// When the user clicks the button, open the modal 
btn.onclick = function() {
  modal.style.display = "block";
}

// When the user clicks on (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}










/* ---- Search Button ---- */
function initSearch() {
  const btn = document.getElementById("searchBtn");
  const cityInput = document.getElementById("searchCity");

  btn.addEventListener("click", () => {
    searchQuery = cityInput.value.trim().toLowerCase();
    // Reset filter to all when doing text search
    activeFilter = "all";
    document.querySelectorAll(".tag").forEach((t) => t.classList.remove("active"));
    document.querySelector('.tag[data-filter="all"]').classList.add("active");
    renderHotels();
  });

  // Also search on Enter key
  cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btn.click();
  });
}

/* ---- Mobile Hamburger ---- */
function initHamburger() {
  const btn = document.getElementById("hamburger");
  const nav = document.getElementById("mobileNav");
  btn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  renderHotels();
  initFilterTags();
  initSearch();
  initHamburger();
});