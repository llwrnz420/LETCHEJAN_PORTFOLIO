// Update Footer Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme Toggle (saved across all pages)
const themeToggle = document.getElementById("themeToggle");
let currentTheme = localStorage.getItem("letchejan_theme") || "light";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  }
  localStorage.setItem("letchejan_theme", theme);
}

applyTheme(currentTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(currentTheme);
  });
}

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Contact page map
const mapElement = document.getElementById("experience-map");

if (mapElement) {
  const mapStatus = document.getElementById("map-status");
  const searchForm = document.getElementById("place-search");
  const searchInput = document.getElementById("place-search-input");
  const searchOptions = document.getElementById("place-search-options");

  if (typeof L === "undefined") {
    mapStatus.textContent = "The map could not be loaded. Please check your internet connection and reload.";
  } else {
    const places = [
      {
        name: "Northern Bukidnon State College (NBSC)",
        coordinates: [8.3602769, 124.8683567]
      },
      {
        name: "Manolo Fortich Municipal Police Station",
        coordinates: [8.3695445, 124.8680586]
      },
      {
        name: "Immaculate Conception Church",
        coordinates: [8.3685484, 124.8658339]
      },
      {
        name: "Manolo Fortich Municipal Hall",
        coordinates: [8.3717309, 124.8565153]
      },
      {
        name: "Manolo Fortich Public Market",
        coordinates: [8.3657193, 124.8650061]
      },
      {
        name: "Manolo Fortich Fire Station",
        coordinates: [8.3693533, 124.8679534]
      },
      {
        name: "Dahilayan Adventure Park",
        coordinates: [8.2025293, 124.8586266]
      },
      {
        name: "Camp Phillips",
        coordinates: [8.3299111, 124.8133511]
      },
      {
        name: "Damilag",
        coordinates: [8.3532435, 124.813055]
      },
      {
        name: "Alae Public Market",
        coordinates: [8.4272022, 124.8107771]
      }
    ];
    const map = L.map(mapElement);
    const markers = new Map();

    const tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    tileLayer.once("tileerror", () => {
      mapStatus.textContent = "Map tiles could not be loaded. Please check your internet connection.";
    });

    places.forEach((place) => {
      const marker = L.marker(place.coordinates)
        .addTo(map)
        .bindPopup(place.name, { autoPan: true });
      markers.set(place.name.toLowerCase(), marker);

      const option = document.createElement("option");
      option.value = place.name;
      searchOptions.appendChild(option);
    });

    map.fitBounds(
      L.latLngBounds(places.map((place) => place.coordinates)),
      { padding: [30, 30], maxZoom: 12 }
    );
    mapStatus.textContent = `Showing all ${places.length} pinned locations. Select a pin for its name.`;

    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = searchInput.value.trim().toLowerCase();
      const match = Array.from(markers.entries()).find(([name]) => name.includes(query));

      if (!query || !match) {
        mapStatus.textContent = "Choose a location from the suggestions to find it on the map.";
        return;
      }

      const marker = match[1];
      map.setView(marker.getLatLng(), 15);
      marker.openPopup();
      mapStatus.textContent = `Showing ${marker.getPopup().getContent()}.`;
    });
  }
}

// Activities Page Logic
const activitiesGrid = document.getElementById("activitiesGrid");

if (activitiesGrid) {
  const defaultActivities = [
    {
      title: "Activity 1",
      description: "Letchejan Portfolio intro page — Laurence, 20 years old, 'ALWAYS TRUST THE PROCESS'.",
      path: "acticity1/activity1.html"
    },
    { title: "Activity 3", description: "Activity 3 files inside the act3 folder.", path: "act3/" },
    { title: "Activity 4", description: "Activity 4 files inside the act4 folder.", path: "act4/" },
    { title: "Activity 5", description: "Activity 5 files inside the act5 folder.", path: "act5/act5.html" },
    { title: "Activity 6", description: "Activity 6 files inside the act6 folder.", path: "act6/" },
    { title: "Activity 7", description: "Activity 7 files inside the act7 folder.", path: "act7/" },
    { title: "Activity 8", description: "Activity 8 files inside the act8 folder.", path: "act8/" },
    { title: "Activity 9", description: "Activity 9 files inside the act9 folder.", path: "act9/" },
    { title: "Activity 10", description: "Activity 10 files inside the act10 folder.", path: "act10/" },
    { title: "Activity 11", description: "Activity 11 files inside the act11 folder.", path: "act11/" },
    { title: "Activity 12", description: "Activity 12 files inside the act12 folder.", path: "act12/" }
  ];

  let activities = JSON.parse(localStorage.getItem("letchejan_activities")) || defaultActivities;

  function renderActivities() {
    activitiesGrid.innerHTML = "";
    activities.forEach((act) => {
      const card = document.createElement("div");
      card.className = "activity-card";
      const linkBtn = act.path
        ? `<a href="${act.path}" class="btn btn-primary btn-sm">Open Activity</a>`
        : "";
      card.innerHTML = `
        <h3>${act.title}</h3>
        <p>${act.description}</p>
        <div>${linkBtn}</div>
      `;
      activitiesGrid.appendChild(card);
    });
  }

  renderActivities();

  // Modal Controls
  const modal = document.getElementById("activityModal");
  const openBtn = document.getElementById("openActivityModalBtn");
  const closeBtn = document.getElementById("closeActivityModal");
  const cancelBtn = document.getElementById("cancelActivityBtn");
  const form = document.getElementById("activityForm");

  openBtn.addEventListener("click", () => modal.classList.remove("hidden"));
  closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
  cancelBtn.addEventListener("click", () => modal.classList.add("hidden"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newAct = {
      title: document.getElementById("actTitle").value.trim(),
      description: document.getElementById("actDescription").value.trim(),
      path: document.getElementById("actPath").value.trim()
    };
    activities.push(newAct);
    localStorage.setItem("letchejan_activities", JSON.stringify(activities));
    renderActivities();
    form.reset();
    modal.classList.add("hidden");
  });
}

// Contact Form Logic
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    formFeedback.textContent = `Thanks, ${name}! Your message has been received.`;
    formFeedback.classList.remove("hidden");
    contactForm.reset();
  });
}
