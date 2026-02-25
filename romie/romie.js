function stopShake() {
  document.getElementById("pageBody").classList.remove("shake");
  document.getElementById("noticeBox").classList.add("hidden");
  document.getElementById("loginBox").classList.remove("hidden");
}

function validateUser() {
  const username = document.getElementById("username").value;

  if (username.trim() !== "") {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("mainBox").classList.remove("hidden");
    typeMessage();
    startHearts();
  }
}


const text = "It is my sincere intention to express my admiration and appreciation.";
let i = 0;

function typeMessage() {
  if (i < text.length) {
    document.getElementById("message").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeMessage, 40);
  }
}


function startHearts() {
  setInterval(createHeart, 500);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 15 + 15) + "px";
  heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}


document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("imageInput");
  if (input) {
    input.addEventListener("change", startFullscreenGallery);
  }
});

function startFullscreenGallery() {
  const input = document.getElementById("imageInput");
  if (input.files.length === 0) return;

  document.getElementById("mainBox").style.display = "none";

  const gallery = document.createElement("div");
  gallery.id = "fullscreenGallery";
  document.body.appendChild(gallery);

  Array.from(input.files).forEach(file => {
    if (!file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.createElement("img");
      img.src = e.target.result;
      img.className = "fullscreen-image";
      gallery.appendChild(img);
    };
    reader.readAsDataURL(file);
  });

  launchFireworks();
  showLoveLetter();
}


function launchFireworks() {
  for (let j = 0; j < 40; j++) {
    setTimeout(createFirework, j * 150);
  }
}

function createFirework() {
  const firework = document.createElement("div");
  firework.className = "firework";
  firework.style.left = Math.random() * 100 + "vw";
  firework.style.top = Math.random() * 80 + "vh";

  document.body.appendChild(firework);
  setTimeout(() => firework.remove(), 1000);
}

const loveLetter =
"From the moment I met you, something changed. " +
"You are my favorite notification, my calm in chaos, " +
"and my always.";

function showLoveLetter() {
  let index = 0;

  const box = document.createElement("div");
  box.style.position = "fixed";
  box.style.top = "50%";
  box.style.left = "50%";
  box.style.transform = "translate(-50%, -50%)";
  box.style.background = "white";
  box.style.padding = "30px";
  box.style.borderRadius = "15px";
  box.style.width = "320px";
  box.style.textAlign = "center";
  box.style.zIndex = "10001";
  box.style.boxShadow = "0 10px 30px rgba(0,0,0,0.4)";
  document.body.appendChild(box);

  function type() {
    if (index < loveLetter.length) {
      box.innerHTML += loveLetter.charAt(index);
      index++;
      setTimeout(type, 40);
    }
  }

  type();
}