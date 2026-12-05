(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var burger = document.getElementById("burger-btn");
  var drawer = document.getElementById("mobile-drawer");
  var dropdown = document.querySelector(".nav-dd");
  var dropdownButton = document.querySelector(".nav-dd-btn");

  function setHeaderState() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 36);
  }

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  if (burger && drawer) {
    burger.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(isOpen));
      header.classList.toggle("menu-open", isOpen);
    });

    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        drawer.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        header.classList.remove("menu-open");
      }
    });
  }

  if (dropdown && dropdownButton) {
    dropdownButton.addEventListener("click", function () {
      var isOpen = dropdown.classList.toggle("open");
      dropdownButton.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", function (event) {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
        dropdownButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (dropdown && dropdownButton) {
        dropdown.classList.remove("open");
        dropdownButton.setAttribute("aria-expanded", "false");
      }
      if (drawer && burger) {
        drawer.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        header.classList.remove("menu-open");
      }
      closeLightbox();
    }
  });

  var imageMap = {
    "ali-amir.jpg": "ali-amir.jpg",
    "Ali-Amir_.jpg": "Ali-Amir_.jpg",
    "Ali-Amir.jpg": "Ali-Amir.jpg",
    "ali-pic-1.jpg": "ali-pic-1.jpg",
    "ali-pic-2.jpg": "ali-pic-2.jpg",
    "ali-pic-3.jpg": "ali-pic-3.jpg",
    "ali-pic-4.jpg": "ali-pic-4.jpg",
    "ali-pic-5.jpg": "ali-pic-5.jpg"
  };

  document.querySelectorAll("img[data-img]").forEach(function (image) {
    var fileName = image.getAttribute("data-img");
    if (imageMap[fileName]) image.src = "assets/images/" + imageMap[fileName];
    if (!image.alt && image.dataset.title) image.alt = image.dataset.title;
  });

  var revealItems = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".gal-tab"));
  var galleryCards = Array.prototype.slice.call(document.querySelectorAll(".gal-card"));
  var activeCategory = "all";

  function visibleGalleryCards() {
    return galleryCards.filter(function (card) {
      return activeCategory === "all" || card.dataset.cat === activeCategory;
    });
  }

  filterButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
    button.addEventListener("click", function () {
      activeCategory = button.dataset.cat || "all";
      filterButtons.forEach(function (tab) {
        var selected = tab === button;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-pressed", String(selected));
      });
      galleryCards.forEach(function (card) {
        card.hidden = activeCategory !== "all" && card.dataset.cat !== activeCategory;
      });
    });
  });

  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lb-img");
  var lightboxCategory = document.getElementById("lb-cat");
  var lightboxTitle = document.getElementById("lb-title");
  var lightboxCaption = document.getElementById("lb-cap");
  var currentLightboxItems = [];
  var currentLightboxIndex = 0;

  function openLightbox(index, items) {
    if (!lightbox || !items.length) return;
    currentLightboxItems = items;
    currentLightboxIndex = index;
    renderLightboxItem();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    var closeButton = document.getElementById("lb-close");
    if (closeButton) closeButton.focus();
  }

  function renderLightboxItem() {
    var card = currentLightboxItems[currentLightboxIndex];
    if (!card) return;
    var image = card.querySelector(".gal-thumb img");
    var category = card.querySelector(".gal-cat");
    var title = card.querySelector(".gal-title");
    var caption = card.querySelector(".gal-cap");
    if (lightboxImage && image) {
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
    }
    if (lightboxCategory && category) lightboxCategory.textContent = category.textContent;
    if (lightboxTitle && title) lightboxTitle.textContent = title.textContent;
    if (lightboxCaption && caption) lightboxCaption.textContent = caption.textContent;
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function stepLightbox(direction) {
    if (!currentLightboxItems.length) return;
    currentLightboxIndex = (currentLightboxIndex + direction + currentLightboxItems.length) % currentLightboxItems.length;
    renderLightboxItem();
  }

  document.querySelectorAll(".gal-thumb").forEach(function (button) {
    button.addEventListener("click", function () {
      var card = button.closest(".gal-card");
      var items = visibleGalleryCards();
      openLightbox(items.indexOf(card), items);
    });
  });

  var closeButton = document.getElementById("lb-close");
  var previousButton = document.getElementById("lb-prev");
  var nextButton = document.getElementById("lb-next");
  if (closeButton) closeButton.addEventListener("click", closeLightbox);
  if (previousButton) previousButton.addEventListener("click", function () { stepLightbox(-1); });
  if (nextButton) nextButton.addEventListener("click", function () { stepLightbox(1); });
  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (event) {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("f-name").value.trim();
      var email = document.getElementById("f-email").value.trim();
      var topic = document.getElementById("f-topic").value;
      var message = document.getElementById("f-msg").value.trim();
      var nameError = document.getElementById("err-name");
      var emailError = document.getElementById("err-email");
      var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      nameError.textContent = name.length < 2 ? "Please enter your full name." : "";
      emailError.textContent = validEmail ? "" : "Please enter a valid email address.";
      if (name.length < 2 || !validEmail) {
        (name.length < 2 ? document.getElementById("f-name") : document.getElementById("f-email")).focus();
        return;
      }

      var isManagement = topic === "Property Management Enquiry";
      var phone = isManagement ? "923268418063" : "923313719834";
      var company = isManagement
        ? "Property Management by Ali Amir (+923268418063)"
        : "Property Advices by Ali Amir (+923313719834)";
      var lines = [
        "Assalam-o-Alaikum, I am " + name + ".",
        "Topic: " + topic,
        "Email: " + email,
        message ? "Message: " + message : ""
      ].filter(Boolean);
      var confirmation = document.getElementById("form-confirm");
      var companyLabel = document.getElementById("confirm-company");
      var whatsappLink = document.getElementById("wa-direct-link");
      companyLabel.textContent = company;
      whatsappLink.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(lines.join("\n"));
      confirmation.classList.add("show");
      confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  var hero = document.querySelector(".home-page .hero");
  var heroImage = hero && hero.querySelector(".hero-image");
  if (hero && heroImage) {
    var slides = [
      { type: "video", src: "assets/videos/real_estate_12877.mp4" },
      { type: "image", src: "assets/images/hero_home_architecture_1796291796762.jpg" },
      { type: "video", src: "assets/videos/real_estate_12878.mp4" },
      { type: "image", src: "assets/images/hero_villa_courtyard_1796292984199.jpg" },
      { type: "video", src: "assets/videos/real_estate_15064.mp4" },
      { type: "image", src: "assets/images/hero_property_advices_1796291798396.jpg" },
      { type: "video", src: "assets/videos/real_estate_15773.mp4" },
      { type: "image", src: "assets/images/hero_property_management_1796291799078.jpg" },
      { type: "video", src: "assets/videos/real_estate_5717.mp4" },
      { type: "image", src: "assets/images/hero_skyline_twilight_1796292985954.jpg" },
      { type: "video", src: "assets/videos/real_estate_21226.mp4" },
      { type: "image", src: "assets/images/hero_luxury_lobby_1796292986318.jpg" },
      { type: "video", src: "assets/videos/real_estate_34613.mp4" },
      { type: "image", src: "assets/images/hero_modern_kitchen_1796292985485.jpg" },
      { type: "image", src: "assets/images/advisory_meeting_1796291800138.jpg" },
      { type: "image", src: "assets/images/site_supervision_1796291800887.jpg" }
    ];
    var slideIndex = -1;
    var video = null;
    var timer = null;
    var layer = hero.querySelector(".hero-bg-layer");

    function clearSlideTimer() {
      if (timer !== null) window.clearTimeout(timer);
      timer = null;
    }

    function showSlide(index) {
      clearSlideTimer();
      if (video) {
        video.pause();
        video.remove();
        video = null;
      }

      slideIndex = (index + slides.length) % slides.length;
      var slide = slides[slideIndex];
      heroImage.hidden = false;
      if (slide.type === "image") {
        heroImage.src = slide.src;
        heroImage.classList.remove("slide-enter");
        void heroImage.offsetWidth;
        heroImage.classList.add("slide-enter");
      } else {
        var nextVideo = document.createElement("video");
        nextVideo.className = "hero-video";
        nextVideo.src = slide.src;
        nextVideo.autoplay = true;
        nextVideo.muted = true;
        nextVideo.playsInline = true;
        nextVideo.preload = "auto";
        nextVideo.addEventListener("playing", function () {
          if (video !== nextVideo) return;
          heroImage.hidden = true;
          nextVideo.classList.add("is-ready");
        }, { once: true });
        nextVideo.addEventListener("ended", function () {
          if (video === nextVideo) showSlide(slideIndex + 1);
        }, { once: true });
        layer.insertBefore(nextVideo, layer.querySelector(".hero-bg-glow"));
        video = nextVideo;
        var playback = nextVideo.play();
        if (playback && playback.catch) playback.catch(function () {});
      }

      timer = window.setTimeout(function () {
        showSlide(slideIndex + 1);
      }, slide.type === "video" ? 7000 : 5500);
    }

    showSlide(0);
  }
})();
