
"use strict";

(() => {
  const body = document.body;
  const drawer = document.getElementById("drawer");
  const shade = document.getElementById("shade");
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const toast = document.getElementById("toast");
  const home = document.getElementById("homePage");

  const pages = {
    daily: "dailyPage",
    weekly: "weeklyPage",
    messages: "messagesPage",
    scientific: "scientificPage",
    admin: "adminPage",
    library: "libraryPage",
    student: "studentPage",
    about: "aboutPage"
  };

  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  function closeDrawer() {
    body.classList.remove("open");
    body.style.overflow = "";
  }

  function openDrawer() {
    body.classList.add("open");
    body.style.overflow = "hidden";
  }

  function renderPage(page, saveHistory = true) {
    if (page !== "home" && !pages[page]) {
      page = "home";
    }

    if (home) {
      home.style.display = page === "home" ? "block" : "none";
    }

    Object.entries(pages).forEach(([key, id]) => {
      const element = document.getElementById(id);
      if (!element) return;

      element.classList.toggle("active", key === page);
      element.setAttribute(
        "aria-hidden",
        key === page ? "false" : "true"
      );
    });

    closeDrawer();

    document.title = page === "home"
      ? "إعدادية كربلاء | البوابة الإلكترونية"
      : "إعدادية كربلاء | " + page;

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (saveHistory) {
      const url = page === "home"
        ? location.pathname
        : "#" + page;

      history.pushState({ page }, "", url);
    }
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button) return;

    const page = button.dataset.page;
    renderPage(page);
  });

  menuBtn?.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);
  shade?.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeDrawer();
  });

  window.addEventListener("popstate", event => {
    const page = event.state?.page ||
      location.hash.replace("#", "") ||
      "home";

    renderPage(page, false);
  });

  document.getElementById("notificationBtn")
    ?.addEventListener("click", () => {
      showToast("لا توجد تنبيهات جديدة حالياً");
    });

  const initialPage = location.hash.replace("#", "");
  renderPage(initialPage || "home", false);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./service-worker.js")
        .catch(error => console.error(error));
    });
  }

  console.info("Karbala School Portal ready.");
})();
