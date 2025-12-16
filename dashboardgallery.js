const images = [
  { src: "images/dashboard1.jpg", title: "Global Income Distribution Overview" },
  { src: "images/dashboard2.jpg", title: "Inequality Trends Over Time" },
  { src: "images/dashboard3.jpg", title: "Country-Level Inequality Deep Dive" }
];

let currentIndex = 0;
const mainImage = document.getElementById("mainImage");
const title = document.getElementById("dashboardTitle");
const dotsContainer = document.getElementById("dots");

// Create dots
images.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  dot.onclick = () => setSlide(i);
  dotsContainer.appendChild(dot);
});

function updateSlide() {
  mainImage.src = images[currentIndex].src;
  title.textContent = images[currentIndex].title;

  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  updateSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateSlide();
}

function setSlide(index) {
  currentIndex = index;
  updateSlide();
}

// Auto slide
setInterval(nextSlide, 4000);

// Initial
updateSlide();
