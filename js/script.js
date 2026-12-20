const attractions = [
  {
    "id": "castle",
    "name": "Marmaris Castle and Museum",
    "category": "Museums & history",
    "location": "Tepe, Marmaris Old Town",
    "description": "Explore the stone fortress overlooking the harbour and discover the history of Marmaris.",
    "details": "The castle was rebuilt during the Ottoman period in 1522 and now houses a museum with archaeological and historical exhibits. Walk around the courtyard and enjoy the views from the walls. Check opening hours and ticket information before visiting.",
    "image": "castle.jpg",
    "alt": "Stone castle walls beside white houses and palm trees",
    "website": "https://www.ktb.gov.tr/EN-36210/where-to-visit.html"
  },
  {
    "id": "marina",
    "name": "Marmaris Marina",
    "category": "Activities",
    "location": "Netsel Marina, Marmaris",
    "description": "A lively marina with yachts, waterfront restaurants and views across the bay.",
    "details": "Take a walk past the moored boats or stop for a meal overlooking the water. Ask a local tour operator about boat trips and check the weather before booking.",
    "image": "marina.jpg",
    "alt": "Small boats moored along a waterfront promenade",
    "website": ""
  },
  {
    "id": "bazaar",
    "name": "Marmaris Grand Bazaar",
    "category": "Food & culture",
    "location": "Kemeraltı, city centre",
    "description": "Browse covered shopping streets selling spices, textiles, souvenirs and local goods.",
    "details": "Spend time exploring the small shops and comparing prices. Look for traditional Turkish products and take a break at a nearby café.",
    "image": "bazaar.jpg",
    "alt": "Covered shopping street lined with shops and shoppers",
    "website": ""
  },
  {
    "id": "beach",
    "name": "Marmaris Beach",
    "category": "Beaches",
    "location": "Central Marmaris waterfront",
    "description": "Relax beside the sea or walk along the promenade with views of the surrounding hills.",
    "details": "The public beach is close to cafés and hotels. Bring sun protection, check local swimming conditions and follow signs about safe areas.",
    "image": "beach.jpg",
    "alt": "Curved sandy beach with blue water, umbrellas and wooded hills",
    "website": ""
  },
  {
    "id": "old-town",
    "name": "Marmaris Old Town",
    "category": "Museums & history",
    "location": "Kaleiçi, Tepe",
    "description": "Explore narrow lanes, traditional houses and small shops below the castle.",
    "details": "Wander through the historic quarter and stop at a tea house. Some streets are steep or have steps, so comfortable footwear is useful.",
    "image": "old-town.jpg",
    "alt": "Stone steps between white buildings and flowering plants",
    "website": ""
  },
  {
    "id": "fountains",
    "name": "Dancing Fountains",
    "category": "Family attractions",
    "location": "19 Mayıs Gençlik Meydanı, city centre",
    "description": "Visit the central square, known for its water displays, lights and clock tower.",
    "details": "The fountain is a popular evening stop when shows are running. Display times can vary, so check locally rather than relying on a fixed schedule.",
    "image": "fountains.jpg",
    "alt": "Fountain pool in a paved square in front of a clock tower",
    "website": ""
  },
  {
    "id": "nimara-cave",
    "name": "Nimara Cave",
    "category": "Nature & walks",
    "location": "Cennet Adasi (Paradise Island), Marmaris",
    "description": "Discover a natural cave with striking rock formations and a history of ancient worship.",
    "details": "The cave is on the Nimara peninsula near Marmaris. The approach involves a walk on uneven paths, so wear suitable footwear and check local access before visiting.",
    "image": "nimara-cave.jpg",
    "alt": "Rock formations and stalagmites inside Nimara Cave",
    "website": "https://marmaris.meb.gov.tr/www/ilcemiz-hakkinda/icerik/27"
  },
  {
    "id": "national-park",
    "name": "Marmaris National Park",
    "category": "Nature & walks",
    "location": "Forested hills and coast around Marmaris",
    "description": "Discover pine-covered hills, scenic paths and a quieter side of the resort.",
    "details": "Enjoy the natural surroundings on permitted paths. Bring water, check local access and fire restrictions, and leave the landscape as you found it.",
    "image": "national-park.jpg",
    "alt": "Yellow wildflowers in front of a wooded hillside",
    "website": "https://goturkiye.com/marmaris/marmaris-goturkiye"
  },
  {
    "id": "icmeler",
    "name": "İçmeler Beach",
    "category": "Beaches",
    "location": "İçmeler, Marmaris district",
    "description": "A sheltered bay with a long beach, seafront cafés and green hills.",
    "details": "İçmeler is a neighbouring resort within the Marmaris district. You can reach it by local minibus or travel along the coastal route. Check transport and sea conditions before setting off.",
    "image": "icmeler.jpg",
    "alt": "Curving beach with parasols, hotels and palm trees",
    "website": ""
  },
  {
    "id": "harbour",
    "name": "Marmaris Harbour",
    "category": "Nature & walks",
    "location": "Kordon, central waterfront",
    "description": "Enjoy a stroll along the harbour, where traditional boats and waterfront cafés meet.",
    "details": "Watch the boats arrive and take in views of the castle and hills. The harbour is a good starting point for exploring the old town and the waterfront on foot.",
    "image": "harbour.jpg",
    "alt": "Boats and yachts in the harbour beyond red tiled rooftops",
    "website": ""
  }
];

const page = document.body.dataset.page;
let favourites = [];

try {
  const saved = JSON.parse(localStorage.getItem("marmaris-favourites"));
  if (Array.isArray(saved)) {
    favourites = saved;
  }
} catch (error) {
  favourites = [];
}

function updateCount() {
  const counters = document.querySelectorAll(".favourite-count");
  for (let counter of counters) {
    counter.textContent = favourites.length;
  }
  const total = document.getElementById("saved-total");
  if (total) {
    total.textContent = favourites.length + " attractions saved";
    if (favourites.length === 1) {
      total.textContent = "1 attraction saved";
    }
  }
}

function saveFavourites() {
  try {
    localStorage.setItem("marmaris-favourites", JSON.stringify(favourites));
  } catch (error) {
    return;
  }
}

function updateFavouriteButton(button, item) {
  let label = "Add to favourites";
  if (favourites.includes(item.id)) {
    label = "Saved";
  }
  if (page === "favourites") {
    label = "Remove favourite";
  }
  button.textContent = label;
  button.setAttribute("aria-pressed", favourites.includes(item.id));
  button.setAttribute("aria-label", label + " for " + item.name);
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "attraction-card";
  let heading = "h3";
  if (page === "attractions") {
    heading = "h2";
  }
  let link = "";
  if (item.website !== "") {
    link = `<p><a href="${item.website}">Visitor information</a></p>`;
  }
  card.innerHTML = `
    <img class="card-image" src="../media/images/${item.image}" alt="${item.alt}" width="960" height="640" loading="lazy">
    <div class="card-content">
      <p class="category">${item.category}</p>
      <${heading}>${item.name}</${heading}>
      <p class="location">${item.location}</p>
      <p class="description">${item.description}</p>
      <div class="card-actions">
        <button class="button secondary details-button" type="button" aria-expanded="false" aria-controls="details-${item.id}">View details</button>
        <button class="button favourite-button" type="button">Add to favourites</button>
      </div>
      <div class="details" id="details-${item.id}" hidden>
        <p>${item.details}</p>
        ${link}
      </div>
    </div>`;

  const details = card.querySelector(".details");
  const detailsButton = card.querySelector(".details-button");
  detailsButton.setAttribute("aria-label", "View details for " + item.name);
  detailsButton.addEventListener("click", function () {
    details.hidden = !details.hidden;
    let label = "View details";
    if (!details.hidden) {
      label = "Hide details";
    }
    detailsButton.textContent = label;
    detailsButton.setAttribute("aria-expanded", !details.hidden);
    detailsButton.setAttribute("aria-label", label + " for " + item.name);
  });

  const favouriteButton = card.querySelector(".favourite-button");
  updateFavouriteButton(favouriteButton, item);
  favouriteButton.addEventListener("click", function () {
    const position = favourites.indexOf(item.id);
    if (position === -1) {
      favourites.push(item.id);
    } else {
      favourites.splice(position, 1);
    }
    saveFavourites();
    updateCount();
    if (page === "favourites") {
      const nextCard = card.nextElementSibling || card.previousElementSibling;
      card.remove();
      const empty = document.getElementById("empty-favourites");
      empty.hidden = favourites.length > 0;
      if (nextCard) {
        nextCard.querySelector(".favourite-button").focus();
      } else {
        empty.querySelector("a").focus();
      }
    } else {
      updateFavouriteButton(favouriteButton, item);
    }
  });
  return card;
}

function showCards(container, items) {
  container.innerHTML = "";
  for (let item of items) {
    container.appendChild(createCard(item));
  }
}

function searchText(text) {
  return text.toLowerCase().replaceAll("ç", "c").replaceAll("ğ", "g").replaceAll("ı", "i").replaceAll("ö", "o").replaceAll("ş", "s").replaceAll("ü", "u").replaceAll("\u0307", "");
}

function filterAttractions() {
  const keyword = searchText(document.getElementById("search").value.trim());
  const category = document.getElementById("category").value;
  let results = [];
  for (let item of attractions) {
    const text = searchText(item.name + " " + item.description + " " + item.location + " " + item.category + " " + item.details);
    if (text.includes(keyword) && (category === "All" || item.category === category)) {
      results.push(item);
    }
  }
  showCards(document.getElementById("attraction-list"), results);
  const count = document.getElementById("results-count");
  if (results.length === 0) {
    count.textContent = "No attractions found. Try a different keyword or category.";
  } else {
    count.textContent = "Showing " + results.length + " of " + attractions.length + " attractions";
  }
}

if (page === "index") {
  showCards(document.getElementById("featured-list"), [attractions[0], attractions[1], attractions[3]]);
}

if (page === "attractions") {
  document.getElementById("search").addEventListener("input", filterAttractions);
  document.getElementById("category").addEventListener("change", filterAttractions);
  document.getElementById("clear-filters").addEventListener("click", function () {
    document.getElementById("search").value = "";
    document.getElementById("category").value = "All";
    filterAttractions();
    document.getElementById("search").focus();
  });
  filterAttractions();
}

if (page === "favourites") {
  let savedPlaces = [];
  for (let item of attractions) {
    if (favourites.includes(item.id)) {
      savedPlaces.push(item);
    }
  }
  showCards(document.getElementById("favourites-list"), savedPlaces);
  document.getElementById("empty-favourites").hidden = savedPlaces.length > 0;
}

updateCount();

const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("navigation");
menuButton.hidden = false;
navigation.classList.add("mobile-menu");
menuButton.addEventListener("click", function () {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open);
  if (open) {
    menuButton.textContent = "Close menu";
  } else {
    menuButton.textContent = "Menu";
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
    menuButton.focus();
  }
});

let visits = 1;
try {
  visits = Number(localStorage.getItem("marmaris-visits")) + 1;
  localStorage.setItem("marmaris-visits", visits);
} catch (error) {
  visits = 1;
}
const visitCount = document.getElementById("visit-count");
if (visitCount) {
  visitCount.textContent = "Page views on this device: " + visits;
}

function showError(field, message) {
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", message !== "");
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const status = document.getElementById("form-status");
    let firstError = null;

    showError(name, "");
    showError(email, "");
    showError(message, "");

    if (name.value.trim() === "") {
      showError(name, "Please enter your name.");
      firstError = name;
    }
    if (!email.validity.valid) {
      showError(email, "Please enter a valid email address.");
      if (!firstError) {
        firstError = email;
      }
    }
    if (message.value.trim().length < 10) {
      showError(message, "Please enter at least 10 characters.");
      if (!firstError) {
        firstError = message;
      }
    }
    if (firstError) {
      status.textContent = "Please correct the highlighted fields.";
      firstError.focus();
    } else {
      status.textContent = "Your form has passed validation. This is a demonstration, so no message was sent.";
      contactForm.reset();
    }
  });
}
