// Sign Up Form Demo
document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("signupMsg");

  if(name && email){
    msg.innerText = "✅ Signed up successfully! (Demo)";
    msg.style.color="#00ff88";
    e.target.reset();
  } else {
    msg.innerText = "❌ Please fill all fields";
    msg.style.color="red";
  }
});


// Fade-in sections on scroll
const fadeSections = document.querySelectorAll(".fade-section");
const revealOnScroll = () => {
  const trigger = window.innerHeight * 0.85;
  fadeSections.forEach(section => {
    if(section.getBoundingClientRect().top < trigger){
      section.classList.add("visible");
    }
  });
};
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Hamburger Menu Toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    // Remove 'active' class to close menu
    navMenu.classList.remove("active");
  });
});

document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const msg = document.getElementById("signupMsg");

  if(name && email && phone){
    msg.innerText = "✅ Signed up successfully! (Demo)";
    msg.style.color="#00ff88";
    e.target.reset();
  } else {
    msg.innerText = "❌ Please fill all fields";
    msg.style.color="red";
  }
});


const testimonialTrack = document.querySelector(".testimonial-track");

testimonialTrack.addEventListener("mouseenter", () => {
  testimonialTrack.style.animationPlayState = "paused";
});

testimonialTrack.addEventListener("mouseleave", () => {
  testimonialTrack.style.animationPlayState = "running";
});


