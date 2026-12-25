/* ==========================================================================
   1. SREEJA'S ARTWORK DATA
   To add a new artwork later:
   - Drop your image into the "images/" folder
   - Copy one block below and update its details
   - Valid category values: "traditional", "scenery", "portraits", "zentangle"
   ========================================================================== */
const artworks = [
  {
    title: "Kalamkari Krishna",
    category: "traditional",
    medium: "Kalamkari Illustration",
    image: "images/KalamkariPainting.jpeg?v=2",
    description:
      "A traditional Kalamkari-inspired piece depicting Lord Krishna playing the flute beneath blooming branches, surrounded by ornate cows, swirling florals, and a bold terracotta backdrop framed by a geometric border."
  },
  {
    title: "Madhubani Radha & Krishna",
    category: "traditional",
    medium: "Madhubani Folk Painting",
    image: "images/MadhubaniPainting.jpeg?v=2",
    description:
      "A vibrant Madhubani scene of Radha and Krishna by a lotus pond beneath an arching tree, watched over by a peacock and glowing moon, enclosed in an intricate red-and-gold motif border."
  },
  {
    title: "Radha & Krishna Serenity",
    category: "traditional",
    medium: "Painting",
    image: "images/RadhaKrishnaPainting.jpeg",
    description:
      "A gentle, stylized portrait of Radha and Krishna with closed eyes and Krishna's flute beside a white cow, bathed in warm magenta, golden yellow, and fiery orange washes."
  },
  {
    title: "Monet's Lily Pond Recreation",
    category: "scenery",
    medium: "Landscape Painting",
    image: "images/ClaudeMonetRecreation.jpeg",
    description:
      "A recreation inspired by Claude Monet's water lily garden, featuring an arched bridge nestled in lush hanging greens, glowing white lilies drifting across blue water, and rosy blooms in the foreground."
  },
  {
    title: "Ghibli Garden Cottage",
    category: "scenery",
    medium: "Landscape Painting",
    image: "images/GibliPainting.jpeg?v=2",
    description:
      "A cozy Studio Ghibli-inspired hideaway tucked among sunlit trees, complete with a quiet stone lantern, mossy garden rocks, wildflowers, and rich dappled foliage."
  },
  {
    title: "Starry Night in Space",
    category: "scenery",
    medium: "Acrylic / Mixed Media",
    image: "images/StarryNightSpaceRecreaction.jpeg?v=2",
    description:
      "A cosmic twist on Van Gogh's Starry Night, painted in rhythmic swirling strokes as a bright rocket lifts off from a cratered moon past Earth, glowing planets, and a radiant golden sun."
  },
  {
    title: "Winter Christmas Tree",
    category: "scenery",
    medium: "Painting",
    image: "images/ChristmasTreePainting.jpeg",
    description:
      "A festive snow-covered pine rising against a drifting starry blue night, glowing with bright yellow and crimson ornaments beneath a luminous golden star."
  },
  {
    title: "Morgan Freeman Portrait",
    category: "portraits",
    medium: "Graphite & Charcoal Sketch",
    image: "images/MorganFreemanSketch.jpeg",
    description:
      "A detailed monochrome portrait study capturing expressive eyes, finely layered facial texture, softly shaded shadows, and delicate highlights across tightly curled silver hair and beard."
  },
  {
    title: "Yumeko Jabami",
    category: "portraits",
    medium: "Watercolor Illustration",
    image: "images/YumekoWatercolorPainting.jpeg?v=2",
    description:
      "An expressive watercolor character portrait featuring Yumeko's striking crimson blazer, dark hair, and intense red eyes as she reaches forward toward the viewer."
  },
  {
    title: "Amrita Sher-Gil Inspired Portrait",
    category: "portraits",
    medium: "Portrait Painting",
    image: "images/AmritaSherGilPainting.jpeg",
    description:
      "A graceful portrait inspired by Amrita Sher-Gil's expressive style, showing a poised woman in a deep green saree scattered with blush pink florals, turquoise earrings, and soft pink blossoms held in hand against a luminous green backdrop."
  },
  {
    title: "Quiet Gaze — Anime Study",
    category: "portraits",
    medium: "Watercolor & Ink Illustration",
    image: "images/Anime.jpeg",
    description:
      "A delicate side-profile anime illustration painted in soft washes, featuring dark hair tied back with a braided coral ribbon, warm amber eyes, rosy cheeks, and a matching red bow at her collar."
  },
  {
    title: "Smart World Zentangle",
    category: "zentangle",
    medium: "Ink & Colored Zentangle",
    image: "images/SmartWorldZentangle.jpeg",
    description:
      "An imaginative eye-shaped window filled with a futuristic world—a robot, wind turbine, Earth, DNA strand, solar panels, music notes, and Saturn—framed by intricate black-and-white Zentangle swirls with pops of color."
  },
  {
    title: "Independence Day Mandala",
    category: "zentangle",
    medium: "Ink Mandala Art",
    image: "images/IndependantDayPainting.jpeg",
    description:
      "A tricolor tribute built from delicate hand-drawn mandalas and hanging beaded tassels—saffron orange above, a deep cobalt chakra-inspired mandala at the center, and emerald teal below."
  },
  {
    title: "Golden Parrot Zentangle",
    category: "zentangle",
    medium: "Ink & Color Zentangle",
    image: "images/ZentangleArt.jpeg",
    description:
      "A vivid golden-orange and green parrot perched on textured brown branches, decorated with scalloped feather patterns that stand out against a dense tapestry of monochrome Zentangle florals."
  }
];

/* ==========================================================================
   2. GRAB HTML ELEMENTS
   ========================================================================== */
const galleryGrid = document.getElementById("gallery-grid");
const artworkCount = document.getElementById("artwork-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const yearEl = document.getElementById("year");

// Click lightbox modal
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxMeta = document.getElementById("lightbox-meta");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDescription = document.getElementById("lightbox-description");
const lightboxIndex = document.getElementById("lightbox-index");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const closeTriggers = document.querySelectorAll("[data-close-lightbox]");

let visibleArtworks = [...artworks];
let currentIndex = 0;
let lastFocusedEl = null;

// Keep footer copyright year current automatically
yearEl.textContent = new Date().getFullYear();

/* ==========================================================================
   3. RENDER ARTWORK CARDS
   ========================================================================== */
function renderGallery(category = "all") {
  visibleArtworks =
    category === "all"
      ? [...artworks]
      : artworks.filter((item) => item.category === category);

  const total = visibleArtworks.length;
  artworkCount.textContent = `${total} ${total === 1 ? "work" : "works"}`;

  galleryGrid.innerHTML = "";

  visibleArtworks.forEach((art, index) => {
    const card = document.createElement("article");
    card.className = "artwork-card";
    card.style.animationDelay = `${index * 45}ms`;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "card-trigger";
    button.setAttribute("aria-label", `View ${art.title}`);
    button.addEventListener("click", () => openLightbox(index, button));

    const imageWrap = document.createElement("div");
    imageWrap.className = "card-image-wrap";

    const img = document.createElement("img");
    img.src = art.image;
    img.alt = `${art.title} — ${art.medium}`;
    img.loading = "lazy";
    imageWrap.appendChild(img);

    const caption = document.createElement("div");
    caption.className = "card-caption";

    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = art.title;

    const medium = document.createElement("p");
    medium.className = "card-medium";
    medium.textContent = art.medium;

    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = art.description;

    caption.append(title, medium, description);
    button.append(imageWrap, caption);
    card.appendChild(button);
    galleryGrid.appendChild(card);
  });
}

/* ==========================================================================
   5. CATEGORY FILTERING (Event delegation so clicks always register)
   ========================================================================== */
const filtersContainer = document.querySelector(".filters");
if (filtersContainer) {
  filtersContainer.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    const selected = btn.dataset.filter;

    filterButtons.forEach((other) => {
      const isActive = other === btn;
      other.classList.toggle("is-active", isActive);
      other.setAttribute("aria-pressed", String(isActive));
    });

    renderGallery(selected);
  });
}

/* ==========================================================================
   6. LIGHTBOX MODAL (Open, Update, Next/Prev, Keyboard Support)
   ========================================================================== */
function updateLightboxContent() {
  const art = visibleArtworks[currentIndex];
  if (!art) return;

  lightboxImg.src = art.image;
  lightboxImg.alt = `${art.title} — ${art.medium}`;
  lightboxMeta.textContent = art.medium;
  lightboxTitle.textContent = art.title;
  lightboxDescription.textContent = art.description;
  lightboxIndex.textContent = `${currentIndex + 1} / ${visibleArtworks.length}`;

  const multiple = visibleArtworks.length > 1;
  prevBtn.style.visibility = multiple ? "visible" : "hidden";
  nextBtn.style.visibility = multiple ? "visible" : "hidden";
}

function openLightbox(index, triggerEl) {
  currentIndex = index;
  lastFocusedEl = triggerEl || document.activeElement;
  updateLightboxContent();

  lightbox.hidden = false;
  document.body.classList.add("no-scroll");
  document.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.classList.remove("no-scroll");

  if (lastFocusedEl) {
    lastFocusedEl.focus();
  }
}

function showPrev() {
  currentIndex = (currentIndex - 1 + visibleArtworks.length) % visibleArtworks.length;
  updateLightboxContent();
}

function showNext() {
  currentIndex = (currentIndex + 1) % visibleArtworks.length;
  updateLightboxContent();
}

closeTriggers.forEach((el) => el.addEventListener("click", closeLightbox));
prevBtn.addEventListener("click", showPrev);
nextBtn.addEventListener("click", showNext);

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPrev();
  if (event.key === "ArrowRight") showNext();
});

// Initial render on page load
renderGallery("all");
