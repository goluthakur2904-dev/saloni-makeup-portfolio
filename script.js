/* ==========================================
   PAGE LOADER
========================================== */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(function () {

        loader.style.opacity = "0";
        loader.style.transition = "0.5s";

        setTimeout(function () {

            loader.style.display = "none";

        }, 500);

    }, 300);

});

/* ==========================================
   STICKY HEADER
========================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.background = "rgba(11,8,9,.95)";
        header.style.backdropFilter = "blur(10px)";
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,.35)";

    } else {

        header.style.background = "transparent";
        header.style.backdropFilter = "none";
        header.style.boxShadow = "none";

    }

});


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuIcon.className = "ri-close-line";

    } else {

        menuIcon.className = "ri-menu-line";

    }

});


/* ==========================================
   CLOSE MENU AFTER CLICK
========================================== */

const allLinks = document.querySelectorAll(".nav-links a");

allLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuIcon.className = "ri-menu-line";

    });

});
/* ==========================================
   SERVICES ACCORDION
========================================== */

const serviceButtons = document.querySelectorAll(".service-btn");

serviceButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const content = this.nextElementSibling;
        const icon = this.querySelector("i");

        // Close all other accordions
        serviceButtons.forEach(function (btn) {

            if (btn !== button) {

                btn.nextElementSibling.style.maxHeight = null;

                btn.querySelector("i").className = "ri-add-line";

            }

        });

        // Toggle current accordion
        if (content.style.maxHeight) {

            content.style.maxHeight = null;
            icon.className = "ri-add-line";

        } else {

            content.style.maxHeight = content.scrollHeight + "px";
            icon.className = "ri-subtract-line";

        }

    });

});


/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});


topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* ==========================================
   SMOOTH SCROLL FOR NAVIGATION
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth",
            block: "start"

        });

    });

});
/* ==========================================
   ACTIVE NAVIGATION LINK
========================================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navItems.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   CONTACT FORM
========================================== */

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const phone = contactForm.querySelector('input[type="tel"]').value;
    const message = contactForm.querySelector("textarea").value;

    const whatsappNumber = "919153068363"; // Client ka WhatsApp Number

    const whatsappMessage =
`🌸 *New Appointment Inquiry* 🌸

👤 *Name:* ${name}

📞 *Phone:* ${phone}

📧 *Email:* ${email}

💬 *Message:*
${message}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank");

    contactForm.reset();

});


/* ==========================================
   HERO IMAGE FLOAT EFFECT
========================================== */

const heroImage = document.querySelector(".hero-image img");

document.addEventListener("mousemove", function (e) {

    const x = (window.innerWidth / 2 - e.clientX) / 60;
    const y = (window.innerHeight / 2 - e.clientY) / 60;

    heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

});


/* ==========================================
   SIMPLE SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(
    ".qualification-card, .skill-card, .project-card, .review-card, .contact-box, .contact-form"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (item) {

    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = "0.8s ease";

    observer.observe(item);

});
/* ==========================================
PROJECT GALLERY
========================================== */

const galleries = {

    gallery1: [
        "images/project1/1.jpeg",
        "images/project1/2.jpeg",
        "images/project1/3.jpeg",
        "images/project1/4.jpeg",
    ],

    gallery2: [
        "images/project2/1.jpeg",
        "images/project2/2.jpeg",
        "images/project2/3.jpeg",
        "images/project2/4.jpeg",
        "images/project2/5.jpeg",
    ],

    gallery3: [
        "images/project3/1.jpeg",
        "images/project3/2.jpeg",
        "images/project3/3.jpeg",
        "images/project3/4.jpeg",
    ],

    gallery4: [
        "images/project4/1.jpeg",
        "images/project4/2.jpeg",
        "images/project4/3.jpeg",
    ],

    gallery5: [
        "images/project5/1.jpeg",
        "images/project5/2.jpeg",
        "images/project5/3.jpeg",
        "images/project5/4.jpeg",
    ],

    gallery6: [
        "images/project6/1.jpeg",
        "images/project6/2.jpeg",
        "images/project6/3.jpeg",
    ]

};

const popup = document.querySelector(".gallery-popup");
const popupImage = document.getElementById("gallery-image");

const closeGallery = document.querySelector(".close-gallery");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

const projectCards = document.querySelectorAll(".project-card");

let currentGallery = [];
let currentIndex = 0;

projectCards.forEach(card => {

    card.addEventListener("click", () => {

        const galleryName = card.dataset.gallery;

        currentGallery = galleries[galleryName];

        currentIndex = 0;

        popupImage.src = currentGallery[currentIndex];

        popup.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if(currentIndex >= currentGallery.length){

        currentIndex = 0;

    }

    popupImage.src = currentGallery[currentIndex];

});

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = currentGallery.length - 1;

    }

    popupImage.src = currentGallery[currentIndex];

});

closeGallery.addEventListener("click", closePopup);

popup.addEventListener("click", function(e){

    if(e.target === popup){

        closePopup();

    }

});

document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        closePopup();

    }

});

function closePopup(){

    popup.classList.remove("active");

    document.body.style.overflow = "auto";

}
/* ==========================================
        REVIEW SLIDER
========================================== */

const reviewSwiper = new Swiper(".review-slider", {

    loop: true,

    speed: 900,

    grabCursor: true,

    spaceBetween: 30,

    autoplay: {

        delay: 3000,

        disableOnInteraction: false,

    },

    pagination: {

        el: ".swiper-pagination",

        clickable: true,

    },

    breakpoints: {

        0: {

            slidesPerView: 1,

        },

        768: {

            slidesPerView: 2,

        },

        992: {

            slidesPerView: 3,

        }

    }

});