// Highlight active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveNav() {
    let scrollPos = window.scrollY || window.pageYOffset;

    sections.forEach(section => {
        const offsetTop = section.offsetTop - 120; // adjust for navbar
        const offsetBottom = offsetTop + section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
    });
}

window.addEventListener("scroll", setActiveNav);
window.addEventListener("load", setActiveNav);

// Back to top button
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Copy email button
const copyEmailBtn = document.getElementById("copy-email-btn");
const emailText = document.getElementById("email-text");

if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(emailText.textContent.trim());
            copyEmailBtn.textContent = "Copied!";
            setTimeout(() => {
                copyEmailBtn.textContent = "Copy Email";
            }, 1500);
        } catch (err) {
            console.error("Failed to copy email:", err);
            copyEmailBtn.textContent = "Error";
            setTimeout(() => {
                copyEmailBtn.textContent = "Copy Email";
            }, 1500);
        }
    });
}
