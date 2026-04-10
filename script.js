const tickerItems = [
  "Emerald economy loop",
  "Real U.S. stock data",
  "Gamified investing",
  "Portfolio & history",
  "Visual quant strategies",
  "Automated execution",
  "Strategy backtesting",
  "Zero-risk financial education"
];

function buildTicker() {
  const track = document.getElementById("ticker-track");
  if (!track) {
    return;
  }

  const repeated = [...tickerItems, ...tickerItems];
  track.innerHTML = repeated
    .map(
      (item, index) =>
        `<span class="ticker-item"><b>${String(index + 1).padStart(2, "0")}</b><span>${item}</span></span>`
    )
    .join("");
}

function drawChart() {
  const line = document.getElementById("chart-line");
  const area = document.getElementById("chart-area");
  if (!line || !area) {
    return;
  }

  const values = [182, 176, 188, 190, 185, 198, 210, 201, 214, 208, 197, 189, 174, 166, 158, 171, 183, 178, 192, 208, 215];
  const left = 40;
  const right = 600;
  const top = 40;
  const bottom = 220;
  const max = 220;
  const min = 150;
  const step = (right - left) / (values.length - 1);

  const points = values.map((value, index) => {
    const x = left + step * index;
    const y = bottom - ((value - min) / (max - min)) * (bottom - top);
    return [x, y];
  });

  const path = points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(" ");
  const areaPath = `${path} L ${right} ${bottom} L ${left} ${bottom} Z`;

  line.setAttribute("d", path);
  area.setAttribute("d", areaPath);

  const length = line.getTotalLength();
  line.style.strokeDasharray = `${length}`;
  line.style.strokeDashoffset = `${length}`;

  requestAnimationFrame(() => {
    line.style.transition = "stroke-dashoffset 1.5s ease";
    line.style.strokeDashoffset = "0";
  });
}

function setupReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  elements.forEach((element) => observer.observe(element));
}

function setupHeroCarousel() {
  const carousel = document.querySelector("[data-hero-carousel]");
  if (!carousel) {
    return;
  }

  const track = carousel.querySelector(".hero-carousel-track");
  const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
  const prevButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));

  if (!track || slides.length <= 1) {
    return;
  }

  let currentIndex = 0;
  let autoTimer = null;

  function render() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
      const active = index === currentIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", String(active));
    });
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => {
      goTo(currentIndex + 1, false);
    }, 5000);
  }

  function goTo(index, resetTimer = true) {
    currentIndex = (index + slides.length) % slides.length;
    render();

    if (resetTimer) {
      startAuto();
    }
  }

  prevButton?.addEventListener("click", () => goTo(currentIndex - 1));
  nextButton?.addEventListener("click", () => goTo(currentIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = Number(dot.getAttribute("data-carousel-dot"));
      goTo(index);
    });
  });

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);
  carousel.addEventListener("focusin", stopAuto);
  carousel.addEventListener("focusout", startAuto);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAuto();
      return;
    }

    startAuto();
  });

  render();
  startAuto();
}

buildTicker();
drawChart();
setupReveal();
setupHeroCarousel();
