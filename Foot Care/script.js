/* ========================================
   SoleCare — Foot Care Website Scripts
   ======================================== */

// ============ DATA ============

const services = [
  {
    icon: "fas fa-hand-sparkles",
    title: "Medical Pedicure",
    desc: "Clinical-grade nail and skin care performed by certified specialists for healthy, beautiful feet.",
    price: 85,
    duration: "60 min"
  },
  {
    icon: "fas fa-spa",
    title: "Reflexology Massage",
    desc: "Therapeutic pressure-point massage that relieves tension and promotes natural healing throughout the body.",
    price: 95,
    duration: "75 min"
  },
  {
    icon: "fas fa-shoe-prints",
    title: "Custom Orthotics",
    desc: "Precision-fitted orthotic insoles designed from 3D scans of your feet for maximum comfort and support.",
    price: 250,
    duration: "45 min"
  },
  {
    icon: "fas fa-heartbeat",
    title: "Diabetic Foot Care",
    desc: "Specialized assessment and treatment for diabetic patients, preventing complications and ensuring foot health.",
    price: 120,
    duration: "60 min"
  },
  {
    icon: "fas fa-leaf",
    title: "Luxury Foot Spa",
    desc: "Indulgent soak, exfoliation, mask, and massage using premium organic botanicals for ultimate relaxation.",
    price: 110,
    duration: "90 min"
  },
  {
    icon: "fas fa-microscope",
    title: "Nail Fungus Treatment",
    desc: "Advanced laser and topical therapy to eliminate fungal infections and restore nail clarity.",
    price: 150,
    duration: "30 min"
  }
];

const testimonials = [
  {
    name: "Maria Johnson",
    role: "Regular Client",
    text: "SoleCare completely transformed my feet! After years of discomfort, Dr. Sarah's diabetic foot care plan has me walking pain-free. The staff is incredibly warm and professional.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    stars: 5
  },
  {
    name: "David Chen",
    role: "Marathon Runner",
    text: "As a runner, my feet take a beating. The custom orthotics from SoleCare are a game-changer — no more knee pain! The fitting process was thorough and the results are incredible.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    stars: 5
  },
  {
    name: "Aisha Williams",
    role: "Spa Enthusiast",
    text: "The luxury foot spa is pure heaven! I've tried many spas in the city and none compare to the attention to detail at SoleCare. The organic products smell divine and my feet feel brand new.",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&h=80&fit=crop&crop=face",
    stars: 5
  }
];

const chatResponses = [
  "Thanks for reaching out! How can I help you today?",
  "We have openings this week! Would you like me to check available times?",
  "Our medical pedicure is very popular — it includes a full foot health assessment.",
  "Yes, we accept most insurance plans for medical treatments. Let me check your specific plan.",
  "I'd recommend starting with a consultation so we can create a personalized treatment plan for you.",
  "Our prices range from $85 to $250 depending on the service. Would you like a full price list?",
  "Absolutely! We use only premium, organic, and hypoallergenic products.",
  "You can book online right here, or I can schedule it for you. What works best?"
];

// ============ DOM ELEMENTS ============

const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const servicesGrid = document.getElementById("servicesGrid");
const testimonialsGrid = document.getElementById("testimonialsGrid");
const serviceSelectGrid = document.getElementById("serviceSelectGrid");
const bookingForm = document.getElementById("bookingForm");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
const chatBadge = document.getElementById("chatBadge");
const contactForm = document.getElementById("contactForm");
const newsletterForm = document.getElementById("newsletterForm");

// ============ STATE ============

let currentStep = 1;
let selectedService = null;
let chatResponseIndex = 0;

// ============ INIT ============

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderTestimonials();
  renderServiceSelect();
  initScrollAnimations();
  initCounters();
  setMinDate();

  // Welcome chat message after delay
  setTimeout(() => {
    addChatMessage("Hi! 👋 Welcome to SoleCare. How can I help you today?", "incoming");
    chatBadge.style.display = "flex";
  }, 2000);
});

// ============ NAVBAR ============

// Scroll effect
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);

  // Active link
  const sections = document.querySelectorAll("section[id]");
  let current = "";
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute("id");
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

// Mobile menu
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Close on link click
navLinks.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

// ============ RENDER FUNCTIONS ============

function renderServices() {
  servicesGrid.innerHTML = services.map((s, i) => `
    <div class="service-card animate-on-scroll" style="transition-delay: ${i * 0.1}s">
      <div class="service-icon"><i class="${s.icon}"></i></div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <div class="service-price">$${s.price} <small>/ ${s.duration}</small></div>
    </div>
  `).join("");
  initScrollAnimations();
}

function renderTestimonials() {
  testimonialsGrid.innerHTML = testimonials.map((t, i) => `
    <div class="testimonial-card animate-on-scroll" style="transition-delay: ${i * 0.1}s">
      <div class="testimonial-stars">${"★".repeat(t.stars)}${"☆".repeat(5 - t.stars)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <img src="${t.avatar}" alt="${t.name}" loading="lazy" />
        <div>
          <strong>${t.name}</strong>
          <span>${t.role}</span>
        </div>
      </div>
    </div>
  `).join("");
  initScrollAnimations();
}

function renderServiceSelect() {
  serviceSelectGrid.innerHTML = services.map((s, i) => `
    <div class="service-select-card" data-index="${i}" onclick="selectService(${i})">
      <i class="${s.icon}"></i>
      <h4>${s.title}</h4>
      <div>${s.duration}</div>
      <div class="price">$${s.price}</div>
    </div>
  `).join("");
}

// ============ BOOKING SYSTEM ============

function selectService(index) {
  selectedService = services[index];
  document.querySelectorAll(".service-select-card").forEach((card, i) => {
    card.classList.toggle("selected", i === index);
  });
}

function setMinDate() {
  const dateInput = document.getElementById("date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }
}

prevBtn.addEventListener("click", () => {
  if (currentStep > 1) {
    goToStep(currentStep - 1);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentStep === 1) {
    if (!selectedService) {
      showToast("Please select a service");
      return;
    }
    goToStep(2);
  } else if (currentStep === 2) {
    if (!validateStep2()) return;
    renderPaymentSummary();
    goToStep(3);
  } else if (currentStep === 3) {
    const method = document.querySelector('input[name="paymentMethod"]:checked').value;
    if (method === "card" && !validateCard()) return;
    renderConfirmation();
    goToStep(4);
  }
});

function goToStep(step) {
  // Update step indicators
  document.querySelectorAll(".step").forEach((el, i) => {
    el.classList.remove("active", "completed");
    if (i + 1 < step) el.classList.add("completed");
    if (i + 1 === step) el.classList.add("active");
  });

  // Show/hide content
  document.querySelectorAll(".booking-step-content").forEach(el => el.classList.remove("active"));
  document.getElementById("step" + step).classList.add("active");

  // Buttons
  prevBtn.style.display = step > 1 && step < 4 ? "inline-flex" : "none";
  nextBtn.style.display = step < 4 ? "inline-flex" : "none";

  if (step === 3) nextBtn.textContent = "Confirm & Pay";
  else nextBtn.textContent = "Continue";

  currentStep = step;
}

function validateStep2() {
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!name || !email || !phone || !date || !time) {
    showToast("Please fill in all required fields");
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("Please enter a valid email");
    return false;
  }
  return true;
}

function validateCard() {
  const num = document.getElementById("cardNumber").value.replace(/\s/g, "");
  const exp = document.getElementById("expiry").value;
  const cvv = document.getElementById("cvv").value;

  if (num.length < 13 || !exp || cvv.length < 3) {
    showToast("Please enter valid card details");
    return false;
  }
  return true;
}

function renderPaymentSummary() {
  const tax = (selectedService.price * 0.08).toFixed(2);
  const total = (selectedService.price + parseFloat(tax)).toFixed(2);

  document.getElementById("paymentSummary").innerHTML = `
    <div class="summary-row"><span>${selectedService.title}</span><span>$${selectedService.price}</span></div>
    <div class="summary-row"><span>Duration</span><span>${selectedService.duration}</span></div>
    <div class="summary-row"><span>Tax (8%)</span><span>$${tax}</span></div>
    <div class="summary-row total"><span>Total</span><span>$${total}</span></div>
  `;
}

function renderConfirmation() {
  const name = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const method = document.querySelector('input[name="paymentMethod"]:checked').value;
  const methodLabels = { card: "Credit Card", paypal: "PayPal", inperson: "Pay In Person" };

  document.getElementById("confirmDetails").innerHTML = `
    <p><strong>Service:</strong> ${selectedService.title}</p>
    <p><strong>Date:</strong> ${new Date(date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
    <p><strong>Time:</strong> ${time}</p>
    <p><strong>Client:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Payment:</strong> ${methodLabels[method]}</p>
  `;
}

function resetBooking() {
  currentStep = 1;
  selectedService = null;
  bookingForm.reset();
  document.querySelectorAll(".service-select-card").forEach(c => c.classList.remove("selected"));
  goToStep(1);
}

// Payment method toggle
document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
  radio.addEventListener("change", () => {
    document.getElementById("cardForm").style.display = radio.value === "card" ? "block" : "none";
  });
});

// Card number formatting
document.getElementById("cardNumber").addEventListener("input", (e) => {
  let val = e.target.value.replace(/\D/g, "").substring(0, 16);
  e.target.value = val.replace(/(.{4})/g, "$1 ").trim();
});

// Expiry formatting
document.getElementById("expiry").addEventListener("input", (e) => {
  let val = e.target.value.replace(/\D/g, "").substring(0, 4);
  if (val.length > 2) val = val.substring(0, 2) + "/" + val.substring(2);
  e.target.value = val;
});

// ============ CHAT ============

chatToggle.addEventListener("click", () => {
  chatWindow.classList.toggle("open");
  chatBadge.style.display = "none";
  if (chatWindow.classList.contains("open")) chatInput.focus();
});

chatClose.addEventListener("click", () => {
  chatWindow.classList.remove("open");
});

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = chatInput.value.trim();
  if (!msg) return;

  addChatMessage(msg, "outgoing");
  chatInput.value = "";

  // Simulated typing & response
  const typing = document.createElement("div");
  typing.className = "chat-typing";
  typing.textContent = "Dr. Sarah is typing...";
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    typing.remove();
    const response = chatResponses[chatResponseIndex % chatResponses.length];
    chatResponseIndex++;
    addChatMessage(response, "incoming");
  }, 1200 + Math.random() * 800);
});

function addChatMessage(text, type) {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const div = document.createElement("div");
  div.className = `chat-message ${type}`;
  div.innerHTML = `${text}<span class="time">${time}</span>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ============ CONTACT FORM ============

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("Message sent! We'll get back to you soon.");
  contactForm.reset();
});

// ============ NEWSLETTER ============

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("Subscribed! Check your email for a welcome offer.");
  newsletterForm.reset();
});

// ============ SCROLL ANIMATIONS ============

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  document.querySelectorAll(".animate-on-scroll").forEach(el => {
    observer.observe(el);
  });
}

// ============ COUNTER ANIMATION ============

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-count"));
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll(".stat-number").forEach(el => observer.observe(el));
}

function animateCounter(el, target) {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString();
    }
  }, 25);
}

// ============ TOAST ============

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}
