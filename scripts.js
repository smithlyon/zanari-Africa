document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu toggle
const ham = document.querySelector('.hamburger');
const nav = document.querySelector('.main-nav');
ham.addEventListener('click', () => {
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

// Contact form
function handleContact(e) {
  e.preventDefault();
  alert("Message sent! We’ll get back to you soon.");
  e.target.reset();
}

// Scroll reveal animation
window.addEventListener('scroll', revealOnScroll);

function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    const revealPoint = 100;
    if (revealTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
}
// Services collapsible tabs
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(btn => {
  btn.addEventListener("click", function() {
    this.classList.toggle("active");

    const content = this.nextElementSibling;
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      content.classList.remove("show");
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      content.classList.add("show");
    }
  });
});

// Run once at load
revealOnScroll();
