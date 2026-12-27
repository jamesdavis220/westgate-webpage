const ICONS = {
  Engine: `<svg viewBox="0 0 24 24"><path d="M7 10V7h10v3"/><path d="M5 10h14l2 3v5h-3l-2 2H8l-2-2H3v-5l2-3z"/><path d="M9 4h6"/><path d="M12 4v3"/><circle cx="12" cy="14" r="2"/></svg>`,
  Electrical: `<svg viewBox="0 0 24 24"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>`,
  Body: `<svg viewBox="0 0 24 24"><path d="M3 14l2-6h14l2 6"/><rect x="2" y="14" width="20" height="5" rx="2"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="19" r="2"/></svg>`,
  Suspension: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>`
};

const PARTS = [
  { year: 2018, make: "Chevrolet", model: "Silverado 1500", part: "5.3L V8 Engine Assembly", note: "Example • Grade A • 84k mi", price: "$2,450", cat: "Engine", stock: "#WG-1042" },
  { year: 2016, make: "Ford", model: "F-150", part: "6-Speed Automatic Transmission", note: "Example • 4WD • Tested", price: "$1,350", cat: "Engine", stock: "#WG-1089" },
  { year: 2019, make: "Ram", model: "1500", part: "Tailgate Assembly (White)", note: "Example • Backup Camera", price: "$475", cat: "Body", stock: "#WG-1104" },
  { year: 2015, make: "GMC", model: "Sierra 1500", part: "Alternator (170 Amp)", note: "Example • Bench Tested", price: "$145", cat: "Electrical", stock: "#WG-1121" },
  { year: 2017, make: "Toyota", model: "Camry", part: "Front Driver Door Shell", note: "Example • Silver • Clean", price: "$325", cat: "Body", stock: "#WG-1158" },
  { year: 2014, make: "Jeep", model: "Cherokee", part: "2.4L Starter Motor", note: "Example • OEM Mopar", price: "$85", cat: "Electrical", stock: "#WG-1173" },
  { year: 2020, make: "Nissan", model: "Altima", part: "LED Headlight Assembly (RH)", note: "Example • Clear Lens", price: "$240", cat: "Body", stock: "#WG-1202" },
  { year: 2013, make: "Chevrolet", model: "Tahoe", part: "Rear Differential Carrier (3.42)", note: "Example • Complete", price: "$650", cat: "Engine", stock: "#WG-1219" },
  { year: 2016, make: "Honda", model: "Accord", part: "17\" Alloy Wheel (Single)", note: "Example • Straight, No Rash", price: "$135", cat: "Suspension", stock: "#WG-1244" },
  { year: 2018, make: "Ford", model: "Explorer", part: "A/C Compressor", note: "Example • 3.5L V6", price: "$160", cat: "Electrical", stock: "#WG-1260" },
  { year: 2015, make: "Dodge", model: "Charger", part: "Front Bumper Cover (Black)", note: "Example • Minor Scuffs", price: "$280", cat: "Body", stock: "#WG-1288" },
  { year: 2017, make: "Chevrolet", model: "Malibu", part: "Front Strut & Spindle (LH)", note: "Example • 1.5L Turbo", price: "$115", cat: "Suspension", stock: "#WG-1305" },
  { year: 2012, make: "Ford", model: "F-250 Super Duty", part: "Transfer Case Assembly", note: "Example • 6.7L • Elec Shift", price: "$790", cat: "Engine", stock: "#WG-1331" },
  { year: 2019, make: "Toyota", model: "Tacoma", part: "Power Side Mirror (LH)", note: "Example • Turn Signal", price: "$150", cat: "Body", stock: "#WG-1347" }
];

const grid = document.getElementById("partsGrid");
const countEl = document.getElementById("resultsCount");
const emptyEl = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const chips = document.querySelectorAll(".chip");
let activeCat = "all";

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = PARTS.filter(item => {
    const matchesCat = activeCat === "all" || item.cat === activeCat;
    const haystack = `${item.year} ${item.make} ${item.model} ${item.part} ${item.stock}`.toLowerCase();
    return matchesCat && (!q || haystack.includes(q));
  });

  countEl.textContent = `Showing ${filtered.length} of ${PARTS.length} sample parts`;
  emptyEl.style.display = filtered.length ? "none" : "block";

  grid.innerHTML = filtered.map(item => `
    <article class="card">
      <div class="thumb">
        <span class="badge">${item.cat}</span>
        <span class="stock-tag">${item.stock}</span>
        ${ICONS[item.cat]}
      </div>
      <div class="card-body">
        <div class="vehicle">${item.year} ${item.make} ${item.model}</div>
        <h2 class="part-name">${item.part}</h2>
        <p class="part-note">${item.note}</p>
        <div class="card-footer">
          <span class="price">${item.price}</span>
          <a class="btn-call" href="tel:3183253284" aria-label="Call about ${item.year} ${item.make} ${item.model} ${item.part}">
            &#9742; Call
          </a>
        </div>
      </div>
    </article>
  `).join("");
}

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeCat = chip.dataset.cat;
    render();
  });
});

searchInput.addEventListener("input", render);
render();
