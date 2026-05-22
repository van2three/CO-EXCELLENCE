/**
 * Co-Excellence - Diesel Farm Tricycle Parts Site
 * Static site interactions
 */

(function () {
  "use strict";

  const header = document.querySelector(".header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  /* Sticky header on scroll */
  function initHeaderScroll() {
    if (!header) return;

    const onScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add("header--scrolled");
      } else {
        header.classList.remove("header--scrolled");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Mobile navigation */
  function initMobileNav() {
    if (!menuToggle || !nav) return;

    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("nav--open");
      menuToggle.classList.toggle("menu-toggle--open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    nav.querySelectorAll(".nav__link").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("nav--open");
        menuToggle.classList.remove("menu-toggle--open");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* Scroll reveal animation */
  function initReveal() {
    const reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* Product filter (products page) */
  function initProductFilter() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card[data-category]");

    if (!filterBtns.length || !productCards.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.filter;

        filterBtns.forEach((b) => b.classList.remove("filter-btn--active"));
        btn.classList.add("filter-btn--active");

        productCards.forEach((card) => {
          if (category === "all" || card.dataset.category === category) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }

  /* Contact form (client-side only) */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const message = document.getElementById("form-message");

    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (message) {
        message.textContent =
          "Thank you for your inquiry. Our export team will respond within 24 business hours.";
        message.className = "form-message form-message--success";
      }

      form.reset();
    });
  }

  /* Image fallback for missing assets */
  function initImageFallback() {
    document.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener("error", function handleError() {
        const alt = this.getAttribute("alt") || "Image";
        const parent = this.parentElement;

        if (parent && !parent.querySelector(".img-placeholder")) {
          this.style.display = "none";
          const placeholder = document.createElement("div");
          placeholder.className = "img-placeholder";
          placeholder.textContent = alt + " — Add image per README_IMAGE_GUIDE.md";
          parent.appendChild(placeholder);
        }

        this.removeEventListener("error", handleError);
      });
    });
  }

  /* Active nav link */
  function setActiveNav() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav__link").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("nav__link--active");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileNav();
    initReveal();
    initProductFilter();
    initContactForm();
    initImageFallback();
    setActiveNav();
  });
})();
