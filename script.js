// City ratings extracted from Dashboard 2 snapshot (9 visible cities)
const cityRatings = [
  { city: "Bangkok", accuracy: 9.5, cleanliness: 9.4, communication: 9.6, location: 9.2, value: 9.3 },
  { city: "Cape Town", accuracy: 9.6, cleanliness: 9.5, communication: 9.7, location: 9.7, value: 9.5 },
  { city: "Hong Kong", accuracy: 9.2, cleanliness: 9.0, communication: 9.4, location: 9.6, value: 9.0 },
  { city: "Istanbul", accuracy: 9.3, cleanliness: 9.1, communication: 9.5, location: 9.4, value: 9.2 },
  { city: "Mexico City", accuracy: 9.7, cleanliness: 9.6, communication: 9.8, location: 9.8, value: 9.6 },
  { city: "New York", accuracy: 9.6, cleanliness: 9.3, communication: 9.7, location: 9.6, value: 9.4 },
  { city: "Paris", accuracy: 9.6, cleanliness: 9.2, communication: 9.7, location: 9.7, value: 9.3 },
  { city: "Rio de Janeiro", accuracy: 9.6, cleanliness: 9.4, communication: 9.8, location: 9.8, value: 9.3 },
  { city: "Rome", accuracy: 9.6, cleanliness: 9.5, communication: 9.7, location: 9.6, value: 9.4 }
].map((row) => ({
  ...row,
  overall: Number(
    ((row.accuracy + row.cleanliness + row.communication + row.location + row.value) / 5).toFixed(2)
  )
}));

let sortKey = "overall";
let sortDir = "desc";
let searchQuery = "";
let detailMode = "detailed";

const ratingsBody = document.getElementById("ratingsBody");
const citySearch = document.getElementById("citySearch");
const detailedToggle = document.getElementById("detailedToggle");
const overallToggle = document.getElementById("overallToggle");

function getScoreClass(val) {
  if (val >= 9.6) return "score-high";
  if (val <= 9.25) return "score-low";
  return "score-mid";
}

function renderTable() {
  const filtered = cityRatings
    .filter((item) => item.city.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (typeof valA === "string") {
        return sortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortDir === "asc" ? valA - valB : valB - valA;
    });

  const detailClass = detailMode === "overall" ? "detail-col is-hidden" : "detail-col";

  document.querySelectorAll(".ratings-table th.detail-col").forEach((th) => {
    th.classList.toggle("is-hidden", detailMode === "overall");
  });

  ratingsBody.innerHTML = filtered
    .map(
      (row) => `
      <tr>
        <td>${row.city}</td>
        <td class="${detailClass}"><span class="score-pill ${getScoreClass(row.accuracy)}">${row.accuracy.toFixed(1)}</span></td>
        <td class="${detailClass}"><span class="score-pill ${getScoreClass(row.cleanliness)}">${row.cleanliness.toFixed(1)}</span></td>
        <td class="${detailClass}"><span class="score-pill ${getScoreClass(row.communication)}">${row.communication.toFixed(1)}</span></td>
        <td class="${detailClass}"><span class="score-pill ${getScoreClass(row.location)}">${row.location.toFixed(1)}</span></td>
        <td class="${detailClass}"><span class="score-pill ${getScoreClass(row.value)}">${row.value.toFixed(1)}</span></td>
        <td><strong>${row.overall.toFixed(2)}</strong></td>
      </tr>
    `
    )
    .join("");
}

document.querySelectorAll(".ratings-table th[data-sort]").forEach((th) => {
  th.addEventListener("click", () => {
    const key = th.dataset.sort;
    if (sortKey === key) {
      sortDir = sortDir === "asc" ? "desc" : "asc";
    } else {
      sortKey = key;
      sortDir = key === "city" ? "asc" : "desc";
    }
    renderTable();
  });
});

citySearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderTable();
});

detailedToggle.addEventListener("click", () => {
  detailMode = "detailed";
  detailedToggle.classList.add("active");
  overallToggle.classList.remove("active");
  renderTable();
});

overallToggle.addEventListener("click", () => {
  detailMode = "overall";
  overallToggle.classList.add("active");
  detailedToggle.classList.remove("active");
  renderTable();
});

// Lightbox for Dashboard Images
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".zoom-trigger").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(btn.dataset.img, btn.dataset.caption));
});

document.querySelectorAll(".dashboard-figure img").forEach((img) => {
  img.addEventListener("click", () => {
    const card = img.closest(".dashboard-card");
    const btn = card.querySelector(".zoom-trigger");
    openLightbox(img.getAttribute("src"), btn ? btn.dataset.caption : img.alt);
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) {
    closeLightbox();
  }
});

// Initial render
renderTable();
