const site = window.VB_SITE || {};
const projectGrid = document.querySelector("#project-grid");
const carousel = document.querySelector(".projects-carousel");
const carouselViewport = document.querySelector(".carousel-viewport");
const carouselControls = document.querySelector("#carousel-controls");
const carouselStatus = document.querySelector("#carousel-status");
const carouselDots = document.querySelector("#carousel-dots");
const previousButton = document.querySelector("#carousel-prev");
const nextButton = document.querySelector("#carousel-next");
const contactAction = document.querySelector("#contact-action");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
const projects = Array.isArray(site.projects) ? site.projects : [];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let projectsPerPage = 3;
let pageIndex = 0;
let pageCount = 0;
let rotationTimer;

function createProjectCard(project, index) {
  const article = document.createElement("article");
  article.className = "project";

  const frame = document.createElement("div");
  frame.className = "project-frame";

  if (project.image) {
    const img = document.createElement("img");
    img.src = `./assets/${encodeURI(project.image)}`;
    img.alt = project.alt || `${project.title || `Projeto ${index + 1}`} da VB Pisos Laminados`;
    img.loading = "lazy";
    frame.append(img);
  } else {
    const placeholder = document.createElement("span");
    placeholder.className = "project-placeholder";
    placeholder.textContent = "Sua foto aqui";
    frame.append(placeholder);
  }

  const title = document.createElement("h3");
  title.textContent = project.title || `Projeto ${String(index + 1).padStart(2, "0")}`;
  article.append(frame, title);
  return article;
}

function getProjectsPerPage() {
  if (window.matchMedia("(max-width: 700px)").matches) return 1;
  if (window.matchMedia("(max-width: 950px)").matches) return 2;
  return 3;
}

function updateCarousel() {
  projectGrid.style.transform = `translateX(-${pageIndex * 100}%)`;
  carouselStatus.textContent = `${String(pageIndex + 1).padStart(2, "0")} / ${String(pageCount).padStart(2, "0")}`;

  for (const [index, page] of [...projectGrid.children].entries()) {
    page.setAttribute("aria-hidden", String(index !== pageIndex));
  }
  for (const [index, dot] of [...carouselDots.children].entries()) {
    if (index === pageIndex) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  }
}

function showPage(index, manual = false) {
  if (pageCount < 2) return;
  pageIndex = (index + pageCount) % pageCount;
  carouselStatus.setAttribute("aria-live", manual ? "polite" : "off");
  updateCarousel();
}

function startRotation() {
  window.clearInterval(rotationTimer);
  if (pageCount < 2 || reducedMotion.matches || document.hidden) return;

  rotationTimer = window.setInterval(() => {
    if (carousel.matches(":hover") || carousel.contains(document.activeElement)) return;
    showPage(pageIndex + 1);
  }, 5000);
}

function renderCarousel() {
  const firstVisibleProject = pageIndex * projectsPerPage;
  projectsPerPage = getProjectsPerPage();
  pageCount = Math.ceil(projects.length / projectsPerPage);
  pageIndex = Math.min(Math.floor(firstVisibleProject / projectsPerPage), Math.max(0, pageCount - 1));

  const pages = [];
  const dots = [];
  for (let start = 0; start < projects.length; start += projectsPerPage) {
    const page = document.createElement("div");
    page.className = "carousel-page";
    page.setAttribute("role", "group");
    page.setAttribute("aria-label", `Projetos ${start + 1} a ${Math.min(start + projectsPerPage, projects.length)} de ${projects.length}`);
    projects.slice(start, start + projectsPerPage).forEach((project, offset) => {
      page.append(createProjectCard(project, start + offset));
    });
    pages.push(page);

    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Mostrar projetos ${start + 1} a ${Math.min(start + projectsPerPage, projects.length)}`);
    dot.addEventListener("click", () => showPage(dots.indexOf(dot), true));
    dots.push(dot);
  }

  projectGrid.replaceChildren(...pages);
  carouselDots.replaceChildren(...dots);
  carouselControls.hidden = pageCount < 2;
  if (pageCount) updateCarousel();
  startRotation();
}

previousButton.addEventListener("click", () => showPage(pageIndex - 1, true));
nextButton.addEventListener("click", () => showPage(pageIndex + 1, true));
window.addEventListener("resize", () => {
  if (getProjectsPerPage() !== projectsPerPage) renderCarousel();
});
document.addEventListener("visibilitychange", startRotation);
reducedMotion.addEventListener("change", startRotation);

let touchStartX;
carouselViewport.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });
carouselViewport.addEventListener("touchend", (event) => {
  if (touchStartX == null) return;
  const difference = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(difference) > 45) showPage(pageIndex + (difference < 0 ? 1 : -1), true);
  touchStartX = undefined;
}, { passive: true });

renderCarousel();

const whatsApp = String(site.whatsapp || "").replace(/\D/g, "");
const instagram = String(site.instagram || "").replace(/^@/, "").trim();
const socialIcons = {
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.148-1.255-.463-2.39-1.475-.883-.788-1.48-1.76-1.653-2.057-.173-.297-.018-.458.13-.606.133-.133.297-.347.446-.52.149-.173.198-.297.297-.495.099-.198.05-.372-.025-.52-.074-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.478s1.065 2.875 1.213 3.073c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.711.227 1.359.195 1.871.118.571-.085 1.758-.718 2.005-1.412.248-.693.248-1.288.173-1.412-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.262c.002-5.45 4.437-9.885 9.89-9.885a9.82 9.82 0 0 1 6.993 2.898 9.82 9.82 0 0 1 2.895 6.995c-.003 5.45-4.438 9.886-9.895 9.886m8.413-18.299A11.8 11.8 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.893c0 2.096.547 4.142 1.588 5.946L.057 24l6.304-1.654a11.84 11.84 0 0 0 5.683 1.448h.005c6.557 0 11.893-5.335 11.896-11.893a11.82 11.82 0 0 0-3.481-8.415"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.7" cy="6.3" r="1" fill="currentColor" stroke="none"/></svg>',
};

function createSocialLink(label, href, icon) {
  const link = document.createElement("a");
  link.className = "contact-social";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.innerHTML = socialIcons[icon];
  const text = document.createElement("span");
  text.textContent = label;
  link.append(text);
  return link;
}

if (whatsApp) {
  const href = `https://api.whatsapp.com/send/?phone=${whatsApp}&text&type=phone_number&app_absent=0&source_surface=20`;
  contactAction.append(createSocialLink("WhatsApp", href, "whatsapp"));

  const floatingLink = document.createElement("a");
  floatingLink.className = "floating-whatsapp";
  floatingLink.href = href;
  floatingLink.target = "_blank";
  floatingLink.rel = "noopener noreferrer";
  floatingLink.setAttribute("aria-label", "Conversar pelo WhatsApp");
  floatingLink.innerHTML = socialIcons.whatsapp;
  document.body.append(floatingLink);
}

if (instagram) {
  const href = `https://www.instagram.com/${encodeURIComponent(instagram)}/`;
  contactAction.append(createSocialLink("Instagram", href, "instagram"));
}

if (!whatsApp && !instagram) {
  const message = document.createElement("p");
  message.className = "contact-pending";
  message.textContent = "Contato em breve";
  contactAction.append(message);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  nav.classList.toggle("is-open", !isOpen);
});

for (const link of nav.querySelectorAll("a")) {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
  });
}

const navLinks = [...nav.querySelectorAll("a")];
const sectionIds = ["solucoes", "projetos", "sobre", "contato"];

function updateActiveNavigation() {
  const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 240);
  let activeId = "inicio";

  for (const id of sectionIds) {
    if (document.getElementById(id).offsetTop <= marker) activeId = id;
  }

  for (const link of navLinks) {
    const isActive = link.getAttribute("href") === `#${activeId}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
window.addEventListener("resize", updateActiveNavigation);
window.addEventListener("pageshow", updateActiveNavigation);
updateActiveNavigation();
