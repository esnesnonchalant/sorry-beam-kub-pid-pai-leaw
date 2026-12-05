(function () {
  "use strict";

  document.querySelectorAll(".reason").forEach(function (button, index) {
    var detail = button.querySelector("span");
    var detailId = "reason-detail-" + (index + 1);
    detail.id = detailId;
    button.setAttribute("aria-controls", detailId);

    button.addEventListener("click", function () {
      var open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      detail.hidden = open;
    });
  });

  var target = new Date("2027-01-01T00:00:00+07:00").getTime();
  var countdownTimer;
  var countdown = document.getElementById("countdown");

  function pad(number) {
    return String(number).padStart(2, "0");
  }

  function tick() {
    var remaining = Math.max(0, target - Date.now());
    var days = Math.floor(remaining / 864e5);
    var hours = Math.floor(remaining % 864e5 / 36e5);
    var minutes = Math.floor(remaining % 36e5 / 6e4);
    var seconds = Math.floor(remaining % 6e4 / 1e3);

    document.getElementById("d").textContent = String(days);
    document.getElementById("h").textContent = pad(hours);
    document.getElementById("m").textContent = pad(minutes);
    document.getElementById("s").textContent = pad(seconds);
    countdown.setAttribute(
      "aria-label",
      "เหลือ " + days + " วัน " + hours + " ชั่วโมง " + minutes + " นาที " + seconds + " วินาที"
    );

    if (document.hidden) return;
    var delay = 1000 - (Date.now() % 1000);
    countdownTimer = window.setTimeout(tick, delay);
  }

  document.addEventListener("visibilitychange", function () {
    window.clearTimeout(countdownTimer);
    tick();
  });
  tick();

  var no = document.getElementById("no");
  var yes = document.getElementById("yes");
  var box = document.getElementById("choices");
  var thanks = document.getElementById("thanks");
  var dodges = 0;
  var tx = 0;
  var ty = 0;
  var labels = ["ไม่ยกโทษ", "ลองอีกที", "จับไม่ได้หรอก", "เมี๊ยวว ช้าไป", "ก็ได้ ยกโทษก็ได้"];

  function dodge() {
    if (dodges >= 4) return;
    dodges++;
    no.textContent = labels[dodges];

    var container = box.getBoundingClientRect();
    var rect = no.getBoundingClientRect();
    var baseLeft = rect.left - tx;
    var baseTop = rect.top - ty;
    var minX = container.left - baseLeft;
    var maxX = container.right - baseLeft - rect.width;
    var minY = container.top - baseTop;
    var maxY = container.bottom - baseTop - rect.height;

    if (maxX >= minX) tx = minX + Math.random() * (maxX - minX);
    if (maxY >= minY) ty = minY + Math.random() * (maxY - minY);
    if (dodges >= 4) {
      tx = 0;
      ty = 0;
    }
    no.style.transform = "translate(" + tx + "px," + ty + "px)";
  }

  no.addEventListener("click", function () {
    if (dodges >= 4) {
      forgive();
    } else {
      dodge();
    }
  });

  function forgive() {
    yes.disabled = true;
    no.disabled = true;
    box.hidden = true;
    thanks.hidden = false;
    thanks.setAttribute("role", "status");

    var thanksCat = document.getElementById("thanksCat");
    var thanksUse = document.getElementById("thanksUse");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      thanksCat.classList.add("pop");
    }
    window.setTimeout(function () {
      thanksUse.setAttribute("href", "#cat-happy");
      thanksCat.classList.remove("pop");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        void thanksCat.getBoundingClientRect();
        thanksCat.classList.add("pop");
      }
    }, 1000);

    thanks.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center"
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (var i = 0; i < 24; i++) {
      (function (index) {
        window.setTimeout(function () {
          var heart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          heart.setAttribute("class", "heart");
          heart.setAttribute("aria-hidden", "true");
          heart.style.left = (Math.random() * 96) + "vw";
          heart.style.opacity = String(.5 + Math.random() * .5);
          heart.innerHTML = '<use href="#heart"/>';
          document.body.appendChild(heart);
          window.setTimeout(function () { heart.remove(); }, 2800);
        }, index * 110);
      })(i);
    }
  }

  yes.addEventListener("click", forgive);
})();
