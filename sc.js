// navegation

function showDetails(index) {

    let details = document.getElementById("details" + index);

    if (details.innerHTML === "") {
        details.innerHTML = services[index];
    }

    else {
        details.innerHTML = "";
    }

}

// gallary

const slideNumber = document.getElementById('slideNumber');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

nextBtn.addEventListener('click', () => {
    galleryGrid.scrollBy({
        left: 320, 
        behavior: 'smooth'
    });
});

prevBtn.addEventListener('click', () => {
    galleryGrid.scrollBy({
        left: -320,
        behavior: 'smooth'
    });
});

// 3. Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("formFeedback");

    if (name === "" || email === "" || message === "") {
        feedback.style.color = "#ff7777";
        feedback.textContent = "Please fill in all fields.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        feedback.style.color = "#ff7777";
        feedback.textContent = "Please enter a valid email address.";
        return;
    }

    feedback.style.color = "#ff7777";
    feedback.textContent = "Thank you! Your form is valid.";
    document.getElementById("contactForm").reset();
});

// 4. Simple mobile navigation
document.getElementById("menuButton").addEventListener("click", function() {
    document.getElementById("navLinks").classList.toggle("show");
});

// Close mobile menu after choosing a section
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks").classList.remove("show");
    });
});


// OFFERS


const offers = [
  { title: "Summer Transformation Pack", desc: "Get 3 months of 1-on-1 personal coaching + custom meal plan for $99 only!" },
  { title: "Free Body Assessment", desc: "Book your comprehensive physical checkup and body fat analysis for free this week." },
  { title: "Partner Training Deal", desc: "Train with a friend and get 30% off your monthly membership fee." }
];

let currentSlide = 0;
const slideTitle = document.getElementById("offerTitle");
const slideDesc = document.getElementById("offerDesc");

function updateSlide(index) {
  slideTitle.textContent = offers[index].title;
  slideDesc.textContent = offers[index].desc;
}

document.getElementById("nextBtn").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % offers.length;
  updateSlide(currentSlide);
});

document.getElementById("prevBtn").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + offers.length) % offers.length;
  updateSlide(currentSlide);
});

// Auto slide rotation
setInterval(() => {
  currentSlide = (currentSlide + 1) % offers.length;
  updateSlide(currentSlide);
}, 4500);