document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  var header = document.getElementById("header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () { nav.classList.toggle("open"); });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  // apply reveal only to elements marked with .reveal
  var reveal = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveal.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add("in"); });
  }

  // 证书灯箱
  var lightbox = document.getElementById("certLightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector(".cert-lightbox-img");
    var lbCap = lightbox.querySelector(".cert-lightbox-cap");
    var closeBtn = lightbox.querySelector(".cert-close");
    document.querySelectorAll(".cert-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lbImg.src = btn.getAttribute("data-src");
        var fig = btn.closest("figure");
        var cap = fig ? fig.querySelector("figcaption") : null;
        lbCap.innerHTML = cap ? cap.innerHTML : "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });
    function closeLB() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    if (closeBtn) closeBtn.addEventListener("click", closeLB);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.classList.contains("cert-lightbox-img")) closeLB();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLB();
    });
  }
});
