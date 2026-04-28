const revealElements = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll(".filter-button");
const portfolioItems = document.querySelectorAll(".sample-item");
const portfolioCards = document.querySelectorAll(".portfolio-card");
const modal = document.querySelector("#videoModal");
const modalVideo = document.querySelector("#modalVideo");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const modalCategory = document.querySelector("#modalCategory");
const closeModal = document.querySelector(".modal-close");
const inquiryForm = document.querySelector("#inquiryForm");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((element) => revealObserver.observe(element));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    portfolioItems.forEach((item) => {
      const card = item.querySelector(".portfolio-card");
      const shouldShow = filter === "all" || card.dataset.category === filter;
      item.classList.toggle("hidden", !shouldShow);
    });
  });
});

function openPreview(card) {
  modalTitle.textContent = card.dataset.title;
  modalDescription.textContent = card.dataset.copy;
  modalCategory.textContent = card.querySelector(".portfolio-meta span").textContent;
  modalVideo.src = card.dataset.video;
  modalVideo.poster = card.dataset.poster;
  document.body.classList.add("modal-open");

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }

  modalVideo.play().catch(() => {
    modalVideo.controls = true;
  });
}

function closePreview() {
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  document.body.classList.remove("modal-open");
  modal.close();
}

portfolioCards.forEach((card) => {
  card.addEventListener("click", () => openPreview(card));
});

closeModal.addEventListener("click", closePreview);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closePreview();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.open) {
    closePreview();
  }
});

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(inquiryForm);
  const name = formData.get("name");
  const eventType = formData.get("event");
  const eventDate = formData.get("date");
  const message = `Hi Wedding Creations, my name is ${name}. I need a digital invitation for ${eventType} on ${eventDate}. Please share designs and pricing details.`;
  const url = `https://wa.me/918882740421?text=${encodeURIComponent(message)}`;

  window.location.href = url;
});
