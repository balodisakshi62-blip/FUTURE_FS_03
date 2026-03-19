const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.querySelector("input[name='name']").value.trim();
    const email = form.querySelector("input[name='email']").value.trim();
    const selectedServices = Array.from(
      form.querySelectorAll("input[name='services']:checked")
    );

    if (!name || !email || selectedServices.length === 0) {
      alert("Please select at least one service so we can confirm your booking.");
      return;
    }

    const serviceList = selectedServices.map((item) => item.value.split("|")[0]);
    const total = selectedServices.reduce((sum, item) => {
      const price = Number(item.value.split("|")[1] || 0);
      return sum + price;
    }, 0);

    alert(
      `Thanks ${name}! Your booking for ${serviceList.join(
        ", "
      )} is received. Total price: ₹${total}. We'll confirm within one business day.`
    );
    form.reset();
  });
}

const checkStatusButton = document.getElementById("check-status");
const statusModal = document.getElementById("status-modal");
const statusOutput = document.getElementById("status-output");
const statusDetail = document.getElementById("status-detail");

if (checkStatusButton && statusModal && statusOutput && statusDetail) {
  checkStatusButton.addEventListener("click", () => {
    const stored = localStorage.getItem("requestStatus");
    const approvedAt = localStorage.getItem("approvedAt");

    if (stored === "approved" && approvedAt) {
      statusOutput.textContent = `Status: Approved • ${approvedAt}`;
      statusDetail.textContent = "Your booking is confirmed. We look forward to seeing you.";
    } else {
      const now = new Date();
      const timestamp = now.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      });
      localStorage.setItem("requestStatus", "approved");
      localStorage.setItem("approvedAt", timestamp);
      statusOutput.textContent = `Status: Approved • ${timestamp}`;
      statusDetail.textContent = "Your booking is confirmed. We look forward to seeing you.";
    }

    statusModal.classList.add("open");
    statusModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
}

if (statusModal) {
  statusModal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close")) {
      closeModal(statusModal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && statusModal.classList.contains("open")) {
      closeModal(statusModal);
    }
  });
}

const stylistCards = document.querySelectorAll(".coach-card");
const modal = document.getElementById("stylist-modal");
const modalName = document.getElementById("modal-name");
const modalRole = document.getElementById("modal-role");
const modalBio = document.getElementById("modal-bio");
const modalAvatar = modal ? modal.querySelector(".modal-avatar") : null;
const modalReviewList = modal ? modal.querySelector(".modal-review-list") : null;
const reviewButtons = document.querySelectorAll(".review-btn");
const reviewModal = document.getElementById("review-modal");
const reviewName = document.getElementById("review-name");
const reviewService = document.getElementById("review-service");
const reviewQuote = document.getElementById("review-quote");
const reviewDetail = document.getElementById("review-detail");
const reviewGallery = document.getElementById("review-gallery");
const reviewAvatar = reviewModal ? reviewModal.querySelector(".modal-avatar") : null;
const bookingTriggers = document.querySelectorAll(".booking-trigger");
const bookingModal = document.getElementById("booking-modal");
const bookingTitle = document.getElementById("booking-title");
const bookingPrice = document.getElementById("booking-price");
const bookingNote = document.getElementById("booking-note");
const bookingAvatar = bookingModal ? bookingModal.querySelector(".modal-avatar") : null;
const imageModal = document.getElementById("image-modal");
const imageModalImg = document.getElementById("image-modal-img");

const openModal = (card) => {
  if (!modal || !modalAvatar || !modalReviewList) return;
  const name = card.dataset.name || "Stylist";
  const role = card.dataset.role || "";
  const bio = card.dataset.bio || "";
  const initials = card.dataset.initials || "UG";
  const review1 = card.dataset.review1 || "";
  const review2 = card.dataset.review2 || "";
  const review3 = card.dataset.review3 || "";
  const avatarStart = card.style.getPropertyValue("--avatar-start");
  const avatarEnd = card.style.getPropertyValue("--avatar-end");

  modalName.textContent = name;
  modalRole.textContent = role;
  modalBio.textContent = bio;
  modalAvatar.innerHTML = `<span>${initials}</span>`;
  modalAvatar.style.background = `linear-gradient(140deg, ${avatarStart || "#e4572e"} 0%, ${
    avatarEnd || "#ffb347"
  } 100%)`;

  modalReviewList.innerHTML = "";
  [review1, review2, review3].forEach((text) => {
    if (!text) return;
    const review = document.createElement("article");
    review.className = "modal-review";
    review.textContent = text;
    modalReviewList.appendChild(review);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeModal = (targetModal) => {
  if (!targetModal) return;
  targetModal.classList.remove("open");
  targetModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

stylistCards.forEach((card) => {
  card.addEventListener("click", () => openModal(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(card);
    }
  });
});

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close")) {
      closeModal(modal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal(modal);
    }
  });
}

const openReviewModal = (card) => {
  if (!reviewModal || !reviewGallery || !reviewAvatar) return;
  const reviewer = card.dataset.reviewer || "Client";
  const service = card.dataset.service || "";
  const quote = card.dataset.quote || "";
  const detail = card.dataset.detail || "";
  const img1 = card.dataset.img1;

  reviewName.textContent = reviewer;
  reviewService.textContent = service;
  reviewQuote.textContent = `“${quote}”`;
  reviewDetail.textContent = detail;
  reviewAvatar.innerHTML = `<span>${reviewer
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()}</span>`;

  reviewGallery.innerHTML = "";
  [img1].forEach((src) => {
    if (!src) return;
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Result for ${service}`;
    img.addEventListener("click", () => {
      if (!imageModal || !imageModalImg) return;
      imageModalImg.src = src;
      imageModal.classList.add("open");
      imageModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
    reviewGallery.appendChild(img);
  });

  reviewModal.classList.add("open");
  reviewModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

reviewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".review");
    if (card) openReviewModal(card);
  });
});

if (reviewModal) {
  reviewModal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close")) {
      closeModal(reviewModal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && reviewModal.classList.contains("open")) {
      closeModal(reviewModal);
    }
  });
}

const openBookingModal = (trigger) => {
  if (!bookingModal || !bookingAvatar) return;
  const pkg = trigger.dataset.package || "Appointment Package";
  const price = trigger.dataset.price || "";
  const note = trigger.dataset.note || "";

  bookingTitle.textContent = pkg;
  bookingPrice.textContent = price;
  bookingNote.textContent = note;
  bookingAvatar.innerHTML = "<span>UG</span>";

  bookingModal.classList.add("open");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

bookingTriggers.forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    openBookingModal(trigger);
  });
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openBookingModal(trigger);
    }
  });
});

if (bookingModal) {
  bookingModal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close")) {
      closeModal(bookingModal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && bookingModal.classList.contains("open")) {
      closeModal(bookingModal);
    }
  });
}

if (imageModal) {
  imageModal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close")) {
      closeModal(imageModal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && imageModal.classList.contains("open")) {
      closeModal(imageModal);
    }
  });
}

const revealItems = document.querySelectorAll(
  ".hero-copy, .hero-card, .section-heading, .card, .coach, .review, .contact-info, .contact-form"
);

revealItems.forEach((item) => item.classList.add("reveal"));

const emailButton = document.getElementById("email-us");
if (emailButton) {
  emailButton.addEventListener("click", (event) => {
    event.preventDefault();
    window.open(emailButton.href, "_blank", "noopener,noreferrer");
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
}
