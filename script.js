// Ganti kode ini sesuai keinginanmu (contoh: "1402" atau "sayang")
const SECRET_PASSCODE = "01012022";
const STORAGE_KEY = "secret_page_unlocked";

const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const unlockForm = document.getElementById("unlock-form");
const passcodeInput = document.getElementById("passcode-input");
const lockError = document.getElementById("lock-error");
const lockBtn = document.getElementById("lock-btn");

const openBtn = document.getElementById("open-btn");
const surpriseBox = document.getElementById("surprise-box");
const heartsContainer = document.getElementById("hearts-container");

let isSurpriseAnimating = false;

function openSurprise() {
  surpriseBox.classList.remove("hidden");
  // Memaksa reflow supaya transisi CSS selalu jalan dari posisi tertutup
  void surpriseBox.offsetWidth;
  surpriseBox.classList.add("is-open");
  openBtn.textContent = "Tutup Pesan 💗";

  for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 100);
  }
}

function closeSurprise(instant = false) {
  if (instant) {
    surpriseBox.classList.remove("is-open");
    surpriseBox.classList.add("hidden");
    openBtn.textContent = "Buka Pesan Rahasia 💌";
    isSurpriseAnimating = false;
    return;
  }

  isSurpriseAnimating = true;
  surpriseBox.classList.remove("is-open");
  openBtn.textContent = "Buka Pesan Rahasia 💌";

  setTimeout(() => {
    if (!surpriseBox.classList.contains("is-open")) {
      surpriseBox.classList.add("hidden");
    }
    isSurpriseAnimating = false;
  }, 520);
}

function setUnlocked(unlocked, animate = true) {
  if (unlocked) {
    sessionStorage.setItem(STORAGE_KEY, "1");
    lockError.textContent = "";

    if (!animate) {
      lockScreen.classList.add("hidden");
      mainContent.classList.remove("hidden");
      return;
    }

    // Animasi keluar pada layar kunci
    lockScreen.classList.add("fade-out");

    setTimeout(() => {
      lockScreen.classList.add("hidden");
      lockScreen.classList.remove("fade-out");

      mainContent.classList.remove("hidden");
      mainContent.classList.add("fade-in");

      setTimeout(() => {
        mainContent.classList.remove("fade-in");
      }, 600);
    }, 420);
  } else {
    sessionStorage.removeItem(STORAGE_KEY);

    if (!animate) {
      mainContent.classList.add("hidden");
      closeSurprise(true);
      lockScreen.classList.remove("hidden");
      return;
    }

    // Animasi keluar saat tombol "Kunci Lagi" ditekan
    mainContent.classList.add("fade-out");

    setTimeout(() => {
      mainContent.classList.add("hidden");
      mainContent.classList.remove("fade-out");
      closeSurprise(true);

      lockScreen.classList.remove("hidden");
      lockScreen.classList.add("fade-in");
      passcodeInput.value = "";
      passcodeInput.focus();

      setTimeout(() => {
        lockScreen.classList.remove("fade-in");
      }, 600);
    }, 420);
  }
}

// Kalau di tab yang sama sudah dibuka, langsung tampil tanpa delay
if (sessionStorage.getItem(STORAGE_KEY) === "1") {
  setUnlocked(true, false);
}

unlockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = passcodeInput.value.trim();

  if (value === SECRET_PASSCODE) {
    setUnlocked(true, true);
    for (let i = 0; i < 15; i++) {
      setTimeout(createHeart, i * 85);
    }
  } else {
    lockError.textContent = "Kodenya belum tepat, coba ingat-ingat lagi ya 😉";
    passcodeInput.select();

    // Efek getar ringan saat kode salah
    lockScreen.classList.remove("shake");
    void lockScreen.offsetWidth;
    lockScreen.classList.add("shake");
  }
});

lockBtn.addEventListener("click", () => {
  setUnlocked(false, true);
});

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
  if (isSurpriseAnimating) return;

  const isOpen = surpriseBox.classList.contains("is-open");
  if (isOpen) {
    closeSurprise(false);
  } else {
    openSurprise();
  }
});