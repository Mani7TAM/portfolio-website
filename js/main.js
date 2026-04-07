/* ==========================================================================
   PORTFOLIO — Main JavaScript
   ==========================================================================
   Table of Contents
   --------------------------------------------------------------------------
   1.  DOM-Ready Wrapper
   2.  Mobile Navigation Toggle
   3.  Header Scroll Shadow
   4.  Active Nav Highlighting
   5.  Scroll-Reveal (IntersectionObserver)
   6.  Lazy-Load Images (IntersectionObserver)
   7.  Back-to-Top Button
   8.  Contact Form Validation
   9.  Dynamic Footer Year
   ========================================================================== */

(function () {
  "use strict";

  /* ========================================================================
     1. DOM-Ready Wrapper
     ======================================================================== */

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    setupMobileNav();
    setupHeaderScroll();
    setupActiveNav();
    setupScrollReveal();
    setupLazyImages();
    setupBackToTop();
    setupContactForm();
    setFooterYear();
  }

  /* ========================================================================
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------------
     Opens / closes the full-screen mobile nav overlay and animates the
     hamburger icon into an "X".  Pressing Escape closes the menu.
     ======================================================================== */

  function setupMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".primary-nav");
    var navLinks = document.querySelectorAll(".nav-link");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("open", !isOpen);

      /* Prevent background scrolling when overlay is open */
      document.body.style.overflow = !isOpen ? "hidden" : "";
    });

    /* Close when a nav link is clicked */
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
        document.body.style.overflow = "";
      });
    });

    /* Close on Escape key */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
        document.body.style.overflow = "";
        toggle.focus();
      }
    });
  }

  /* ========================================================================
     3. Header Scroll Shadow
     ------------------------------------------------------------------------
     Adds a subtle box-shadow to the sticky header once the user scrolls
     past a small threshold, giving a visual "lift" effect.
     ======================================================================== */

  function setupHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var SCROLL_THRESHOLD = 10;

    /* Throttle scroll handler with requestAnimationFrame */
    var ticking = false;

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          header.classList.toggle("scrolled", window.scrollY > SCROLL_THRESHOLD);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ========================================================================
     4. Active Nav Highlighting
     ------------------------------------------------------------------------
     Uses IntersectionObserver on each section to add an "active" class to
     the corresponding nav link, giving users a subtle cue of their
     current position on the page.
     ======================================================================== */

  function setupActiveNav() {
    var sections = document.querySelectorAll(".section[id]");
    var navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length) return;

    if (!("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var id = entry.target.getAttribute("id");
          var link = document.querySelector('.nav-link[href="#' + id + '"]');
          if (!link) return;

          if (entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove("active"); });
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ========================================================================
     5. Scroll-Reveal (IntersectionObserver)
     ------------------------------------------------------------------------
     Elements with the `[data-reveal]` attribute fade-in and slide-up when
     they enter the viewport.  If IntersectionObserver is not supported the
     elements are shown immediately (progressive enhancement).
     ======================================================================== */

  function setupScrollReveal() {
    var targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      /* Fallback: just show everything */
      targets.forEach(function (el) { el.classList.add("revealed"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach(function (el) { observer.observe(el); });
  }

  /* ========================================================================
     5. Lazy-Load Images (IntersectionObserver)
     ------------------------------------------------------------------------
     Images with class `.lazy` have their real `src` stored in `data-src`.
     When the image scrolls into view, `data-src` replaces `src`.
     The native `loading="lazy"` attribute is also set in the HTML as a
     fallback for browsers that support it natively.
     ======================================================================== */

  function setupLazyImages() {
    var images = document.querySelectorAll("img.lazy");
    if (!images.length) return;

    if (!("IntersectionObserver" in window)) {
      images.forEach(loadImage);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            loadImage(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "200px" } /* start loading 200px before viewport */
    );

    images.forEach(function (img) { observer.observe(img); });
  }

  /**
   * Swaps data-src → src and adds the "loaded" class for a fade-in effect.
   * @param {HTMLImageElement} img
   */
  function loadImage(img) {
    var src = img.getAttribute("data-src");
    if (!src) return;

    img.addEventListener("load", function () {
      img.classList.add("loaded");
    });

    img.addEventListener("error", function () {
      /* If real image fails, keep the placeholder and still show it */
      img.classList.add("loaded");
    });

    img.src = src;
    img.removeAttribute("data-src");
  }

  /* ========================================================================
     6. Back-to-Top Button
     ------------------------------------------------------------------------
     Shows a circular button in the bottom-right corner after the user
     scrolls down 600 px.  Clicking it smoothly scrolls back to the top.
     ======================================================================== */

  function setupBackToTop() {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;

    var SHOW_AFTER = 600;
    var ticking = false;

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          if (window.scrollY > SHOW_AFTER) {
            btn.removeAttribute("hidden");
          } else {
            btn.setAttribute("hidden", "");
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ========================================================================
     7. Contact Form — Client-Side Validation
     ------------------------------------------------------------------------
     Validates each field on blur and on submit.  Shows contextual error
     messages directly below the field.

     IMPORTANT — Connecting to a back-end:
       1. Set the form's `action` attribute to your endpoint URL.
       2. In the `handleSubmit` function below, replace the simulated
          success with a real `fetch()` call (example provided in comments).
     ======================================================================== */

  function setupContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var fields = {
      name:    form.querySelector("#name"),
      email:   form.querySelector("#email"),
      message: form.querySelector("#message")
    };

    var honeypot = form.querySelector("#website");

    /* Validate on blur so users get immediate feedback */
    Object.values(fields).forEach(function (input) {
      if (input) {
        input.addEventListener("blur", function () {
          validateField(input);
        });
        /* Clear error styling as user types */
        input.addEventListener("input", function () {
          if (input.classList.contains("invalid")) {
            validateField(input);
          }
        });
      }
    });

    form.addEventListener("submit", handleSubmit);

    /* ------------------------------------------------------------------
       handleSubmit
       ------------------------------------------------------------------ */
    function handleSubmit(e) {
      e.preventDefault();

      /* Anti-spam: if the hidden honeypot field has a value, silently bail */
      if (honeypot && honeypot.value) return;

      /* Validate all fields */
      var isValid = true;
      Object.values(fields).forEach(function (input) {
        if (!validateField(input)) {
          isValid = false;
        }
      });

      if (!isValid) {
        /* Focus the first invalid field */
        var firstInvalid = form.querySelector(".form-input.invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      /* ----- Collect sanitised data ----- */
      var data = {
        name:    sanitize(fields.name.value),
        email:   fields.email.value.trim(),
        message: sanitize(fields.message.value)
      };

      /* ----- Submit to back-end ----- */
      /*
       * Replace the simulated success below with a real fetch() call:
       *
       * fetch("https://your-api.example.com/contact", {
       *   method: "POST",
       *   headers: { "Content-Type": "application/json" },
       *   body: JSON.stringify(data)
       * })
       * .then(function (res) {
       *   if (!res.ok) throw new Error("Server error");
       *   showStatus("success", "Message sent! I'll get back to you soon.");
       *   form.reset();
       *   clearValidationStates();
       * })
       * .catch(function () {
       *   showStatus("error", "Something went wrong. Please try again.");
       * });
       */

      /* Simulated success (remove this block once a real endpoint is wired up) */
      showStatus("success", "Message sent! I\u2019ll get back to you soon.");
      form.reset();
      clearValidationStates();
    }

    /* ------------------------------------------------------------------
       validateField — returns true if the field is valid
       ------------------------------------------------------------------ */
    function validateField(input) {
      var error = input.closest(".form-group").querySelector(".form-error");
      var msg = "";

      var value = input.value.trim();

      switch (input.id) {
        case "name":
          if (!value) {
            msg = "Please enter your name.";
          } else if (value.length < 2) {
            msg = "Name must be at least 2 characters.";
          }
          break;

        case "email":
          if (!value) {
            msg = "Please enter your email.";
          } else if (!isValidEmail(value)) {
            msg = "Please enter a valid email address.";
          }
          break;

        case "message":
          if (!value) {
            msg = "Please enter a message.";
          } else if (value.length < 10) {
            msg = "Message must be at least 10 characters.";
          }
          break;
      }

      if (msg) {
        input.classList.add("invalid");
        input.classList.remove("valid");
        if (error) error.textContent = msg;
        return false;
      } else {
        input.classList.remove("invalid");
        input.classList.add("valid");
        if (error) error.textContent = "";
        return true;
      }
    }

    /* ------------------------------------------------------------------
       Helpers
       ------------------------------------------------------------------ */

    /**
     * Basic email validation (RFC 5322 simplified).
     * For production use, rely on server-side validation as well.
     */
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    /**
     * Escapes HTML entities to prevent XSS when displaying user input.
     */
    function sanitize(str) {
      var div = document.createElement("div");
      div.appendChild(document.createTextNode(str));
      return div.innerHTML;
    }

    function clearValidationStates() {
      Object.values(fields).forEach(function (input) {
        input.classList.remove("valid", "invalid");
        var error = input.closest(".form-group").querySelector(".form-error");
        if (error) error.textContent = "";
      });
    }

    function showStatus(type, message) {
      var status = document.getElementById("form-status");
      if (!status) return;
      status.className = "form-status " + type;
      status.textContent = message;

      /* Auto-hide after 6 seconds */
      setTimeout(function () {
        status.className = "form-status";
        status.textContent = "";
      }, 6000);
    }
  }

  /* ========================================================================
     8. Dynamic Footer Year
     ======================================================================== */

  function setFooterYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }
})();
