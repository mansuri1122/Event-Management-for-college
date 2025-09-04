// Smooth scroll for navigation buttons
document.querySelectorAll("nav button").forEach(button => {
  button.addEventListener("click", () => {
    const sectionId = button.textContent.trim().toLowerCase().replace(" ", "");
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Active button highlight while scrolling
const buttons = document.querySelectorAll("nav button");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  buttons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.textContent.toLowerCase().replace(" ", "") === current) {
      btn.classList.add("active");
    }
  });
});

// Add neon glow effect to active button
const style = document.createElement("style");
style.innerHTML = `
  nav button.active {
    background: #00ffe7;
    color: #111;
    box-shadow: 0 0 25px #00ffe7, 0 0 50px #00ffe7;
  }
`;
document.head.appendChild(style);

// Simple form alert on submit
document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("🎉 Thank you for submitting the form! We will contact you soon.");
    form.reset();
  });
});
