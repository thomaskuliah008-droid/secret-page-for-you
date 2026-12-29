const openBtn = document.getElementById("open-btn");
const surpriseBox = document.getElementById("surprise-box");
const heartsContainer = document.getElementById("hearts-container");

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = ["❤️", "💖", "💗", "💕"][Math.floor(Math.random() * 4)];

  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${14 + Math.random() * 18}px`;
  const duration = 5 + Math.random() * 5;
  heart.style.animationDuration = `${duration}s`;

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

setInterval(createHeart, 650);

openBtn.addEventListener("click", () => {
  const isHidden = surpriseBox.classList.contains("hidden");
  surpriseBox.classList.toggle("hidden");

  if (isHidden) {
    openBtn.textContent = "Tutup Pesan 💗";
    for (let i = 0; i < 15; i++) {
      setTimeout(createHeart, i * 100);
    }
  } else {
    openBtn.textContent = "Buka Pesan Rahasia 💌";
  }
});