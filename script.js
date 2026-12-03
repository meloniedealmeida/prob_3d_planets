const body = document.body;
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = [...document.querySelectorAll(".site-nav a")];

function closeNavigation() {
  body.classList.remove("nav-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

navToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => link.addEventListener("click", closeNavigation));

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.25, 0.5] },
);

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

const resultContent = {
  lunar: {
    image: "assets/results/lunar-placeholder.svg",
    alt: "Placeholder for lunar reconstruction results",
    title: "Lunar qualitative comparison",
    caption: "Replace with the final ground truth, baseline, prediction, and uncertainty panel.",
    dataset: "Lunar dataset",
  },
  mars: {
    image: "assets/results/mars-placeholder.svg",
    alt: "Placeholder for Mars reconstruction results",
    title: "Mars qualitative comparison",
    caption: "Replace with the final Gale-region reconstruction, baselines, and uncertainty panel.",
    dataset: "Mars dataset",
  },
};

const resultTabs = [...document.querySelectorAll("[data-planet]")];
const resultImage = document.querySelector("[data-result-image]");
const resultTitle = document.querySelector("[data-result-title]");
const resultCaption = document.querySelector("[data-result-caption]");
const metricsDataset = document.querySelector("[data-metrics-dataset]");
const resultPanel = document.querySelector("#planet-results");

function selectPlanet(planet) {
  const content = resultContent[planet];
  if (!content) return;

  resultTabs.forEach((tab) => {
    const isSelected = tab.dataset.planet === planet;
    tab.classList.toggle("is-active", isSelected);
    tab.setAttribute("aria-selected", String(isSelected));
  });

  resultImage.src = content.image;
  resultImage.alt = content.alt;
  resultTitle.textContent = content.title;
  resultCaption.textContent = content.caption;
  metricsDataset.textContent = content.dataset;
  resultPanel.setAttribute("aria-labelledby", `tab-${planet}`);
}

resultTabs.forEach((tab) => {
  tab.addEventListener("click", () => selectPlanet(tab.dataset.planet));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const currentIndex = resultTabs.indexOf(tab);
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = resultTabs[(currentIndex + offset + resultTabs.length) % resultTabs.length];
    nextTab.focus();
    selectPlanet(nextTab.dataset.planet);
  });
});

const copyButton = document.querySelector("[data-copy-citation]");
copyButton?.addEventListener("click", async () => {
  const citation = document.querySelector("#bibtex")?.textContent.trim();
  if (!citation) return;

  try {
    await navigator.clipboard.writeText(citation);
    copyButton.textContent = "Copied";
    window.setTimeout(() => { copyButton.textContent = "Copy"; }, 1600);
  } catch {
    copyButton.textContent = "Select text";
  }
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
