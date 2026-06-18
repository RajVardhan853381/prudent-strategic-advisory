const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
scrollProgress.setAttribute("aria-hidden", "true");
document.body.prepend(scrollProgress);

let progressTicking = false;

const setHeaderState = () => {
  if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
  progressTicking = false;
};

const requestProgressUpdate = () => {
  if (progressTicking) return;
  progressTicking = true;
  requestAnimationFrame(updateScrollProgress);
};

setHeaderState();
updateScrollProgress();
window.addEventListener("scroll", () => {
  setHeaderState();
  requestProgressUpdate();
}, { passive: true });
window.addEventListener("resize", requestProgressUpdate);

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navMenu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    if (navMenu) navMenu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  });
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Animate individual timeline steps on service pages
const timelineSteps = document.querySelectorAll(".timeline-step");
if (timelineSteps.length > 0 && "IntersectionObserver" in window && !prefersReducedMotion) {
  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          stepObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -5% 0px" }
  );
  timelineSteps.forEach((step) => stepObserver.observe(step));
} else {
  timelineSteps.forEach((step) => step.classList.add("is-visible"));
}

// Animate the timeline line itself
const timelines = document.querySelectorAll(".timeline");
if (timelines.length > 0 && "IntersectionObserver" in window && !prefersReducedMotion) {
  const tlObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          tlObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  timelines.forEach((tl) => tlObserver.observe(tl));
} else {
  timelines.forEach((tl) => tl.classList.add("is-visible"));
}

const sections = ["about", "services", "portfolio", "global", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
  );

  sections.forEach((section) => navObserver.observe(section));
}

const counters = document.querySelectorAll("[data-counter]");
const runCounter = (counter) => {
  const target = Number(counter.dataset.target);
  const initial = Number(counter.textContent) || 0;
  const duration = 900;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.round(initial + (target - initial) * eased);
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.8 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach((counter) => {
    counter.textContent = counter.dataset.target;
  });
}

const marketContent = {
  americas: {
    label: "Scale",
    title: "Economic Scale & Growth",
    body: "One of the world's largest and fastest-growing markets, presenting unparalleled commercial frontiers."
  },
  emea: {
    label: "Demographics",
    title: "Unprecedented Human Capital",
    body: "A population exceeding 1.4 billion with a median age under 30, offering a vast workforce and consumer base."
  },
  apac: {
    label: "Digital",
    title: "Digital Acceleration",
    body: "Rapid digitalization and sweeping technology adoption are creating entirely new business models and ecosystems."
  },
  globalhubs: {
    label: "Manufacturing",
    title: "Global Production Hub",
    body: "Aggressive government initiatives and massive infrastructure investments are positioning India as a manufacturing powerhouse."
  }
};

const marketPanel = document.querySelector("[data-market-panel]");
const marketButtons = document.querySelectorAll("[data-market]");

if (marketPanel) {
  marketButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const content = marketContent[button.dataset.market];
      if (!content) return;

      marketButtons.forEach((item) => item.classList.toggle("active", item === button));
      marketPanel.style.opacity = "0";
      marketPanel.style.transform = "translateY(8px)";

      window.setTimeout(() => {
        marketPanel.innerHTML = `
          <span>${content.label}</span>
          <h3>${content.title}</h3>
          <p>${content.body}</p>
        `;
        marketPanel.style.opacity = "1";
        marketPanel.style.transform = "translateY(0)";
      }, 150);
    });
  });

  marketPanel.style.transition = "opacity 180ms ease, transform 180ms ease";
}

if (!prefersReducedMotion) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -7}deg) rotateY(${x * 9}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.08}px, ${y * 0.16}px)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });

  document.querySelectorAll(".service-card, .service-detail-card, .process-card, .team-text-card, .quote-card, .contact-form, .contact-vp, .market-panel, .leader-row").forEach((surface) => {
    surface.addEventListener("pointermove", (event) => {
      const rect = surface.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      surface.style.setProperty("--mx", `${x}%`);
      surface.style.setProperty("--my", `${y}%`);
    });
  });

  const parallaxCards = document.querySelectorAll("[data-parallax-card]");
  window.addEventListener(
    "scroll",
    () => {
      const viewportHeight = window.innerHeight;
      parallaxCards.forEach((card) => {
        const visual = card.querySelector(".project-visual");
        if (!visual) return;
        const rect = card.getBoundingClientRect();
        const progress = (rect.top - viewportHeight) / (viewportHeight + rect.height);
        visual.style.transform = `translateY(${progress * -28}px) scale(1.06)`;
      });
    },
    { passive: true }
  );
}

const contactForm = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");
const consultationPhoneNumber = "919999637919";

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "there").trim();
    const organisation = String(formData.get("organisation") || "Not provided").trim();
    const email = String(formData.get("email") || "Not provided").trim();
    const market = String(formData.get("market") || "Not selected").trim();
    const message = String(formData.get("message") || "Not provided").trim();
    const whatsappMessage = [
      "New strategic consultation request",
      "",
      `Name: ${name}`,
      `Organisation: ${organisation}`,
      `Email: ${email}`,
      `Engagement Type: ${market}`,
      "",
      "Strategic Objective:",
      message
    ].join("\n");

    const whatsappUrl = `https://wa.me/${consultationPhoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    formNote.textContent = `Thank you, ${name}. WhatsApp is opening with your ${market} enquiry ready to send.`;
    contactForm.reset();
  });
}

const canvas = document.querySelector("[data-hero-canvas]");
const context = canvas ? canvas.getContext("2d") : null;
let width = 0;
let height = 0;
let nodes = [];
let pointer = { x: 0, y: 0, active: false };

const palette = ["#cba15f", "#2e8b83", "#f6f0e6", "#a7643b"];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = canvas.offsetWidth;
  height = canvas.offsetHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.max(38, Math.min(94, Math.floor(width / 17)));
  nodes = Array.from({ length: count }, (_, index) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    z: Math.random() * 0.8 + 0.2,
    vx: (Math.random() - 0.5) * 0.32,
    vy: (Math.random() - 0.5) * 0.32,
    radius: Math.random() * 2.4 + 0.7,
    color: palette[index % palette.length]
  }));
}

function drawHero() {
  context.clearRect(0, 0, width, height);

  const gradient = context.createRadialGradient(width * 0.72, height * 0.36, 20, width * 0.72, height * 0.36, width * 0.58);
  gradient.addColorStop(0, "rgba(203, 161, 95, 0.16)");
  gradient.addColorStop(0.52, "rgba(46, 139, 131, 0.08)");
  gradient.addColorStop(1, "rgba(16, 17, 19, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  nodes.forEach((node) => {
    node.x += node.vx * node.z;
    node.y += node.vy * node.z;

    if (node.x < -20) node.x = width + 20;
    if (node.x > width + 20) node.x = -20;
    if (node.y < -20) node.y = height + 20;
    if (node.y > height + 20) node.y = -20;

    if (pointer.active) {
      const dx = pointer.x - node.x;
      const dy = pointer.y - node.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 160) {
        node.x -= dx * 0.0025;
        node.y -= dy * 0.0025;
      }
    }
  });

  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const first = nodes[i];
      const second = nodes[j];
      const distance = Math.hypot(first.x - second.x, first.y - second.y);
      if (distance < 132) {
        context.strokeStyle = `rgba(246, 240, 230, ${0.14 * (1 - distance / 132)})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.stroke();
      }
    }
  }

  nodes.forEach((node) => {
    context.fillStyle = node.color;
    context.globalAlpha = 0.42 + node.z * 0.38;
    context.beginPath();
    context.arc(node.x, node.y, node.radius * node.z, 0, Math.PI * 2);
    context.fill();
  });

  context.globalAlpha = 1;
  requestAnimationFrame(drawHero);
}

if (canvas && context) {
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  canvas.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true
    };
  });

  canvas.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  if (!prefersReducedMotion) {
    drawHero();
  } else {
    context.fillStyle = "#101113";
    context.fillRect(0, 0, width, height);
  }
}
