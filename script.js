// //aayushsharma121226

(() => {
  "use strict";

  const root = document.documentElement;

  /* =========================================
     THEME
  ========================================= */

  const themeButtons = document.querySelectorAll(".theme-toggle");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem("aayush-portfolio-theme");
  } catch (_) {}

  const setTheme = (theme, persist = true) => {
    root.dataset.theme = theme;

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = theme === "dark" ? "#151515" : "#f7f7f5";
    }

    themeButtons.forEach(button => {
      button.innerHTML = theme === "dark"
        ? '<i class="ph-fill ph-sun" aria-hidden="true"></i>'
        : '<i class="ph-fill ph-moon" aria-hidden="true"></i>';

      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    });

    if (persist) {
      try {
        localStorage.setItem("aayush-portfolio-theme", theme);
      } catch (_) {}
    }
  };

  setTheme(
    storedTheme === "dark" || storedTheme === "light"
      ? storedTheme
      : systemDark.matches ? "dark" : "light",
    false
  );

  systemDark.addEventListener("change", event => {
    let userPref = null;
    try {
      userPref = localStorage.getItem("aayush-portfolio-theme");
    } catch (_) {}
    if (userPref !== "dark" && userPref !== "light") {
      setTheme(event.matches ? "dark" : "light", false);
    }
  });

  themeButtons.forEach(button => {
    button.addEventListener("click", () => {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  });

  /* =========================================
     MOBILE NAV
  ========================================= */

  const menu = document.querySelector(".mobile-menu");
  const menuButton = document.querySelector(".menu-toggle");

  const closeMenu = () => {
    menu.classList.remove("open");
    menuButton.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("locked");
  };

  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menu.classList.toggle("open", open);
    menuButton.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("locked", open);
  });

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", event => {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 640) closeMenu();
  }, { passive: true });

  /* =========================================
     FOOTER YEAR
  ========================================= */

  document.getElementById("year").textContent = new Date().getFullYear();

  /* =========================================
     CUSTOM CURSOR — single inverted dot
     Native cursor hidden on mouse devices;
     dot inverts via mix-blend-mode: difference
     (colors handled entirely in CSS).
  ========================================= */

  const cursorDot = document.getElementById("cursorDot");

  const supportsFinePointer =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (supportsFinePointer && !prefersReducedMotion && cursorDot) {
    root.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let dotX = mouseX;
    let dotY = mouseY;
    let hasMoved = false;

    const lerp = (a, b, t) => a + (b - a) * t;

    const renderCursor = () => {
      // Slight easing so it feels smooth, not jittery
      dotX = lerp(dotX, mouseX, 0.55);
      dotY = lerp(dotY, mouseY, 0.55);

      cursorDot.style.transform =
        `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;

      requestAnimationFrame(renderCursor);
    };

    window.addEventListener("mousemove", e => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        dotX = mouseX;
        dotY = mouseY;
        cursorDot.classList.add("is-visible");
      }
    }, { passive: true });

    const hideCursor = () => {
      cursorDot.classList.remove("is-visible");
      hasMoved = false;
    };

    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, label';

    document.addEventListener("mouseover", e => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.add("is-hovering");
      }
    });

    document.addEventListener("mouseout", e => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.remove("is-hovering");
      }
    });

    requestAnimationFrame(renderCursor);
  }

})();
