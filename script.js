document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Hamburger Menu Toggle
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("open");
  });

  // Tutup menu mobile saat link diklik
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("open");
    });
  });

  // 2. Sticky Navbar Shadow & Active Link on Scroll
  const navbar = document.getElementById("navbar");
  const sections = document.querySelectorAll("section[id]");
  const backToTopBtn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Efek shadow navbar
    if (scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Tampilkan tombol Back to Top
    if (scrollY > 450) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }

    // Highlight menu navigasi aktif sesuai posisi scroll
    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");
      const activeLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

      if (activeLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          activeLink.classList.add("active");
        } else {
          activeLink.classList.remove("active");
        }
      }
    });
  });

  // 3. Back to Top Smooth Scroll
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // 4. Scroll Reveal Animation (Intersection Observer)
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // 5. Interactive Gallery Lightbox (My Activities)
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const closeLightbox = document.getElementById("closeLightbox");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const imgSrc = item.querySelector("img").src;
      const title = item.getAttribute("data-title");
      const desc = item.getAttribute("data-desc");

      lightboxImg.src = imgSrc;
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;
      lightbox.classList.add("open");
    });
  });

  closeLightbox.addEventListener("click", () => {
    lightbox.classList.remove("open");
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("open");
    }
  });

  // 6. Filter Karya di Section "My Creative Space"
  const filterBtns = document.querySelectorAll(".filter-btn");
  const creativeGrid = document.querySelector(".creative-grid");
  const creativeCards = document.querySelectorAll(".creative-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Ubah tombol aktif
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");
      if (creativeGrid) {
        creativeGrid.classList.toggle("is-filtered", filterValue !== "all");
      }

      creativeCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });
});

// ================= MY LITTLE WORLD: GALLERY FILTER & LIGHTBOX =================
  const worldFilterBtns = document.querySelectorAll(".world-filter-btn");
  const worldCards = Array.from(document.querySelectorAll("#worldMasonry .world-card"));

  const worldLightbox = document.getElementById("worldLightbox");
  const worldCloseBtn = document.getElementById("worldCloseBtn");
  const worldPrevBtn = document.getElementById("worldPrevBtn");
  const worldNextBtn = document.getElementById("worldNextBtn");
  const worldLightboxStage = document.querySelector(".world-lightbox-stage");
  const worldLightboxImg = document.getElementById("worldLightboxImg");
  const worldLightboxSlotName = document.getElementById("worldLightboxSlotName");
  const worldLightboxCategory = document.getElementById("worldLightboxCategory");
  const worldLightboxCounter = document.getElementById("worldLightboxCounter");
  const worldLightboxCaption = document.getElementById("worldLightboxCaption");

  let worldActiveIndex = 0;

  worldCards.forEach((card) => {
    const slot = card.querySelector(".world-photo-placeholder");
    const img = card.querySelector("img");
    if (!slot || !img) return;

    const targetSrc = img.getAttribute("data-src");
    if (!targetSrc) return;

    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) {
        slot.classList.add("has-image");
      }
    });

    img.addEventListener("error", () => {
      slot.classList.remove("has-image");
      img.removeAttribute("src");
    });

    img.src = targetSrc;
  });

  function getVisibleWorldCards() {
    return worldCards.filter((card) => !card.classList.contains("world-hidden"));
  }

  worldFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedCategory = btn.getAttribute("data-world-filter");

      worldFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      worldCards.forEach((card) => {
        card.classList.add("world-filtering-out");
      });

      window.setTimeout(() => {
        worldCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;

          if (shouldShow) {
            card.classList.remove("world-hidden");
            requestAnimationFrame(() => {
              card.classList.remove("world-filtering-out");
              card.classList.add("active");
            });
          } else {
            card.classList.add("world-hidden");
          }
        });
      }, 180);
    });
  });

  function renderWorldLightbox(index) {
    const visibleCards = getVisibleWorldCards();
    if (!visibleCards.length) return;

    const total = visibleCards.length;
    worldActiveIndex = ((index % total) + total) % total;

    const currentCard = visibleCards[worldActiveIndex];
    const img = currentCard.querySelector("img");
    const slot = currentCard.querySelector(".world-photo-placeholder");
    const categoryKey = currentCard.getAttribute("data-category") || "";
    const pillText = currentCard.querySelector(".world-cat-pill")?.textContent.trim() || categoryKey;
    const captionText = currentCard.getAttribute("data-caption") || "";
    const filePath = img?.getAttribute("data-src") || "";

    worldLightboxCategory.textContent = pillText;
    worldLightboxCounter.textContent = `${worldActiveIndex + 1} / ${total}`;
    worldLightboxCaption.textContent = captionText;

    const hasPersonalPhoto = Boolean(slot && slot.classList.contains("has-image") && img && img.src);

    if (hasPersonalPhoto) {
      worldLightboxStage.classList.add("has-image");
      worldLightboxImg.src = img.src;
      worldLightboxImg.alt = img.alt || captionText;
    } else {
      worldLightboxStage.classList.remove("has-image");
      worldLightboxImg.removeAttribute("src");
      worldLightboxSlotName.textContent = filePath;
    }

    const showNav = total > 1;
    worldPrevBtn.style.display = showNav ? "flex" : "none";
    worldNextBtn.style.display = showNav ? "flex" : "none";
  }

  function openWorldLightbox(card) {
    const visibleCards = getVisibleWorldCards();
    const idx = visibleCards.indexOf(card);
    if (idx === -1 || !worldLightbox) return;

    renderWorldLightbox(idx);
    worldLightbox.classList.add("is-open");
    worldLightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeWorldLightbox() {
    if (!worldLightbox) return;
    worldLightbox.classList.remove("is-open");
    worldLightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  worldCards.forEach((card) => {
    card.addEventListener("click", () => openWorldLightbox(card));
  });

  if (worldCloseBtn) {
    worldCloseBtn.addEventListener("click", closeWorldLightbox);
  }

  if (worldPrevBtn) {
    worldPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      renderWorldLightbox(worldActiveIndex - 1);
    });
  }

  if (worldNextBtn) {
    worldNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      renderWorldLightbox(worldActiveIndex + 1);
    });
  }

  if (worldLightbox) {
    worldLightbox.addEventListener("click", (e) => {
      if (e.target === worldLightbox) {
        closeWorldLightbox();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!worldLightbox || !worldLightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeWorldLightbox();
    if (e.key === "ArrowLeft") renderWorldLightbox(worldActiveIndex - 1);
    if (e.key === "ArrowRight") renderWorldLightbox(worldActiveIndex + 1);
  });