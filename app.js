// Built by @frenkiofficial — https://github.com/frenkiofficial
(function () {
  const data = PETALIA_DATA;

  document.getElementById("hero-tagline").textContent =
    data.tagline + ". A cozy Lakeway café for slow mornings, quick drive-thru stops, and pastries fresh from the case.";
  document.getElementById("rating").textContent = data.rating;
  document.getElementById("reviews").textContent = data.reviews;
  document.getElementById("address").textContent = data.address;

  const phoneLink = document.getElementById("phone-link");
  phoneLink.href = data.phoneHref;
  phoneLink.textContent = data.phoneDisplay;
  document.getElementById("header-call").href = data.phoneHref;
  document.getElementById("facebook-link").href = data.facebook;
  document.getElementById("directions-link").href = data.maps;
  document.getElementById("directions-link-2").href = data.maps;

  const perks = document.getElementById("perks");
  data.perks.forEach(function (perk) {
    const card = document.createElement("article");
    card.className = "perk";
    const title = document.createElement("h3");
    title.textContent = perk.title;
    const text = document.createElement("p");
    text.textContent = perk.text;
    card.append(title, text);
    perks.appendChild(card);
  });

  const grid = document.getElementById("menu-grid");
  const count = document.getElementById("menu-count");

  function renderMenu(filter) {
    grid.innerHTML = "";
    const items = data.menu.filter(function (item) {
      return filter === "all" || item.category === filter;
    });
    items.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "menu-item";
      if (item.tag) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = item.tag;
        card.appendChild(tag);
      }
      const title = document.createElement("h3");
      title.textContent = item.name;
      const note = document.createElement("p");
      note.textContent = item.note;
      card.append(title, note);
      if (item.price) {
        const price = document.createElement("p");
        price.className = "price";
        price.textContent = item.price;
        card.appendChild(price);
      }
      grid.appendChild(card);
    });
    count.textContent = "Showing " + items.length + " of " + data.menu.length + " highlights.";
  }

  document.querySelectorAll(".filters button").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll(".filters button").forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");
      renderMenu(button.dataset.filter);
    });
  });
  renderMenu("all");

  let stamps = 0;
  const stampCard = document.getElementById("stamp-card");
  const stampMessage = document.getElementById("stamp-message");

  function renderStamps() {
    stampCard.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
      const stamp = document.createElement("div");
      stamp.className = "stamp" + (i <= stamps ? " filled" : "");
      stamp.textContent = i <= stamps ? "P" : i;
      stampCard.appendChild(stamp);
    }
    stampMessage.textContent = stamps >= 10
      ? "Card complete — your free drink is unlocked."
      : stamps + " of 10 stamps collected. " + (10 - stamps) + " to go.";
  }

  document.getElementById("stamp-button").addEventListener("click", function () {
    if (stamps < 10) stamps += 1;
    renderStamps();
  });
  document.getElementById("reset-stamps").addEventListener("click", function () {
    stamps = 0;
    renderStamps();
  });
  renderStamps();

  const hoursList = document.getElementById("hours-list");
  const austinNow = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));
  const todayName = austinNow.toLocaleDateString("en-US", { weekday: "long" });
  const hourNow = austinNow.getHours() + austinNow.getMinutes() / 60;

  data.hours.forEach(function (entry) {
    const row = document.createElement("li");
    if (entry.day === todayName) row.className = "today";
    const day = document.createElement("span");
    day.textContent = entry.day;
    const label = document.createElement("span");
    label.textContent = entry.label;
    row.append(day, label);
    hoursList.appendChild(row);
  });

  const today = data.hours.find(function (entry) { return entry.day === todayName; });
  const status = document.getElementById("open-status");
  if (today && today.open !== null && hourNow >= today.open && hourNow < today.close) {
    status.textContent = "Open now until 4:00 PM";
  } else if (today && today.open !== null && hourNow < today.open) {
    status.textContent = "Opens today at 7:00 AM";
    status.classList.add("closed");
  } else {
    status.textContent = todayName === "Tuesday" ? "Closed Tuesdays" : "Closed now — see hours below";
    status.classList.add("closed");
  }
})();
