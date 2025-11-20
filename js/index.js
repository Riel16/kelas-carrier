// POPUP LINK
function openLinkPopup(url) {
  document.getElementById("meeting-url").href = url;
  document.getElementById("popup-link").style.display = "flex";
}
function closePopup() {
  document.getElementById("popup-link").style.display = "none";
}

// POPUP CV
function openCVPopup() {
  document.getElementById("popup-cv").style.display = "flex";
}
function closePopupCV() {
  document.getElementById("popup-cv").style.display = "none";
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const header = item.querySelector(".faq-header");

  header.addEventListener("click", () => {
    // Tutup item lain jika ingin perilaku "hanya satu yang terbuka"
    // faqItems.forEach(i => {
    //     if (i !== item) i.classList.remove('active');
    // });

    // Toggle class active
    item.classList.toggle("active");
  });
});
