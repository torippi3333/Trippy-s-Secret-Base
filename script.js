/* =========================
   ページ読み込み時
   一番上へ
========================= */

window.onbeforeunload = () => {
  window.scrollTo(0, 0);
};

window.addEventListener("load", () => {

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

});

// ===== ハンバーガー =====
const btn =
  document.getElementById("menuBtn");

const nav =
  document.getElementById("nav");

const overlay =
  document.getElementById("overlay");

const items =
  document.querySelectorAll(".nav-item");

/* =========================
   MENU OPEN / CLOSE
========================= */

btn.addEventListener("click", () => {

  const isOpen =
    btn.classList.contains("active");

  if(!isOpen){

    btn.classList.add("active");

    nav.classList.add("active");

    overlay.classList.add("active");
  }

  else{

    closeMenu();
  }

});

/* =========================
   CLOSE
========================= */

function closeMenu(){

  btn.classList.remove("active");

  nav.classList.remove("active");

  overlay.classList.remove("active");

  items.forEach(item => {
    item.classList.remove("active");
  });

}

/* =========================
   OVERLAY
========================= */

overlay.addEventListener("click", () => {

  closeMenu();

});

/* =========================
   ICON ONLY
========================= */

items.forEach(item => {

  const icon =
    item.querySelector("i");

  icon.addEventListener("click", (e) => {

    // aタグへ伝播防止
    e.stopPropagation();

    // 開いてたら閉じる
    if(item.classList.contains("active")){

      item.classList.remove("active");

      return;
    }

    // 他閉じる
    items.forEach(i => {
      i.classList.remove("active");
    });

    // 開く
    item.classList.add("active");

  });

});

/* =========================
   SLIDER
========================= */

const slides =
  document.getElementById("slides");

const dots =
  document.querySelectorAll(".slider-dots span");

/* スライダー存在する時だけ */

if(slides && dots.length > 0){

  let current = 0;

  function showSlide(index){

    slides.style.transform =
      `translateX(-${index * 100}%)`;

    dots.forEach(dot => {
      dot.classList.remove("active");
    });

    dots[index].classList.add("active");
  }

  showSlide(current);

  setInterval(() => {

    current++;

    if(current >= dots.length){
      current = 0;
    }

    showSlide(current);

  }, 4000);

}

// ===== Wave Animation =====

document.body.classList.add("loading");

const intro = document.getElementById("intro");

const canvas = document.getElementById("waveCanvas");
const ctx = canvas.getContext("2d");

let width, height;

function resizeWave() {
  width = canvas.width = window.innerWidth * 1.2;
  height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeWave);

resizeWave();

let time = 0;

let baseY = height;
let amplitude = 25;

let phase = "up";

let startTime = null;

// 波
function getY(x) {
  return (
    baseY +
    Math.sin(x * 0.015 + time) * amplitude +
    Math.sin(x * 0.02 + time * 1.3) * (amplitude * 0.5)
  );
}

// 描画
function drawWave() {

  ctx.clearRect(0, 0, width, height);

  ctx.beginPath();

  ctx.moveTo(-width, height);

  for (let x = -width; x <= width * 2; x++) {
    ctx.lineTo(x, getY(x));
  }

  ctx.lineTo(width * 2, height);

  ctx.closePath();

  // グラデーション
  const grad = ctx.createLinearGradient(0, 0, 0, height);

  grad.addColorStop(0, "#dcdcdc");
  grad.addColorStop(0.4, "#f5f5f5");
  grad.addColorStop(1, "#ffffff");

  ctx.fillStyle = grad;

  // ネオン感
  ctx.shadowBlur = 20;
  ctx.shadowColor = "white";

  ctx.fill();

  time += 0.04;

  requestAnimationFrame(drawWave);
}

// アニメ
function animateWave(t) {

  if (!startTime) startTime = t;

  const elapsed = t - startTime;

  // ===== 上へ =====
  if (phase === "up") {

    const d = 1400;

    let p = elapsed / d;

    if (p > 1) p = 1;

    p = 1 - Math.pow(1 - p, 3);

    baseY = height * (1 - p);

    amplitude = 25 * (1 - p);

    if (p === 1) {

      phase = "down";

      startTime = t;
    }
  }

  // ===== 下へ =====
  else if (phase === "down") {

    const d = 900;

    let p = elapsed / d;

    if (p > 1) p = 1;

    baseY = height * p;

    amplitude = 10 * p;

    // 波フェード
    if (p > 0.5) {

      const fade = (p - 0.5) / 0.5;

      canvas.style.opacity = 1 - fade;
    }

    // 終了
    if (p === 1) {

      // 暗幕消す
      intro.style.opacity = 0;

      setTimeout(() => {

        intro.remove();
        canvas.remove();

        document.body.classList.remove("loading");

      }, 1200);

      return;
    }
  }

  requestAnimationFrame(animateWave);
}

// 開始
drawWave();

requestAnimationFrame(animateWave);

/* 未公開SNS */
document.querySelectorAll(".social-link.disabled").forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const name = this.dataset.name;

        // スマホ
        if (window.innerWidth <= 768) {

            alert(`${name}アカウントは\n公開されていません。`);

        }

        // PC
        else {

            alert(`${name}アカウントは公開されていません。`);

        }

    });

});

// ===========================
// お問い合わせ送信
// ===========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        // フォームの内容を取得
        const formData = new FormData(contactForm);

        const data = Object.fromEntries(formData.entries());

        // 一時保存
        sessionStorage.setItem(
            "contactData",
            JSON.stringify(data)
        );

        // ロード画面へ
        window.location.href = "loading-send.html";

    });

}

// ===========================
// discordサーバーが存在しない場合のアラート
// ===========================

const joinBtn = document.querySelector(".join-btn");

if (joinBtn) {

    joinBtn.addEventListener("click", function(e){

        e.preventDefault();

        alert("サーバーが存在しません。");

    });

}