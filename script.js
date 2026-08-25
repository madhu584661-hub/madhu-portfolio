// =========================
// Madhu Verma Portfolio JS
// =========================

const body = document.body;
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const year = document.getElementById("year");


// =========================
// Current Year
// =========================

year.textContent = new Date().getFullYear();


// =========================
// Mobile Navigation
// =========================

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    const icon = menuBtn.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");

});


// Navigation link click hone ke baad menu close
navItems.forEach(item => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("open");

        const icon = menuBtn.querySelector("i");

        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");

    });

});


// =========================
// Dark / Light Mode
// =========================

const savedTheme = localStorage.getItem("madhu-theme");

if (savedTheme === "dark") {

    body.classList.add("dark");

    updateThemeIcon();

}


themeBtn.addEventListener("click", () => {

    body.classList.toggle("dark");

    const theme = body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("madhu-theme", theme);

    updateThemeIcon();

});


function updateThemeIcon() {

    const icon = themeBtn.querySelector("i");

    if (body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

}


// =========================
// Scroll Reveal Animation
// =========================

const revealElements = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// =========================
// Active Navigation Link
// =========================

const sections = document.querySelectorAll("section[id]");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navItems.forEach(item => {

        item.classList.remove("active");

        if (
            item.getAttribute("href") ===
            `#${currentSection}`
        ) {

            item.classList.add("active");

        }

    });

});


// =========================
// Contact Form - Formspree
// =========================

contactForm.addEventListener("submit", event => {

    const submitBtn = contactForm.querySelector("button[type='submit']");
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    
    formNote.textContent = "Sending your message...";

    // Let Formspree handle the submission naturally
    // Form will submit after a short delay
    setTimeout(() => {
        // Form submits to Formspree and redirects
    }, 800);

});