const detailsButton = document.getElementById("detailsButton");
const moreText = document.getElementById("moreText");

if (detailsButton) {
  detailsButton.addEventListener("click", function () {

    if (moreText.style.display === "block") {
      moreText.style.display = "none";
      detailsButton.textContent = "Show More";
    }

    else {
      moreText.style.display = "block";
      detailsButton.textContent = "Show Less";
    }

  });
}

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "Thank you! Holidae will contact you soon.";
  });
}
function bookNow() {
  alert("Booking feature coming soon!");
}