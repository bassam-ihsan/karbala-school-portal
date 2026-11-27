
"use strict";

/* ==========================================
   KARBALA SCHOOL PORTAL
   Application Navigation Controller
   ========================================== */

(() => {
  const app = document.getElementById("app");
  const drawer = document.getElementById("drawer");
  const shade = document.getElementById("shade");
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const notificationBtn = document.getElementById("notificationBtn");
  const toast = document.getElementById("toast");

  const pages = {
    home: "homePage",
    daily: "dailyPage",
    weekly: "weeklyPage",
    messages: "messagesPage",
    scientific: "scientificPage",
    admin: "adminPage",
    library: "libraryPage",
    student: "studentPage",
    about: "aboutPage"
  };

  const pageTitles = {
    home: "الرئيسية",
    daily: "الجدول اليومي",
    weekly: "الجدول الأسبوعي",
    messages: "التواصل مع المدرسين",
    scientific: "التبليغات العلمية",
    admin: "التبليغات الإدارية",
    library: "المكتبة الإلكترونية",
    student: "ملف الطالب",
    about: "عن المدرسة"
  };

  let currentPage = "home";
  let toastTimer = null;

  /* ---------- Notifications ---------- */

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  /* ---------- Navigation ---------- */

  function navigateTo(pageName) {
    if (!pages[pageName]) {
      showToast("القسم المطلوب غير متوفر حالياً");
      return;
    }

    Object.values(pages).forEach(id => {
      const page = document.getElementById(id);
      if (page) page.classList.remove("active");
    });

    const target = document.getElementById(pages[pageName]);

    if (!target) {
      showToast("تعذر تحميل القسم");
      return;
    }

    if (pageName !== "home") {
      target.classList.add("active");
    }

    currentPage = pageName;

    document.title =
      pageTitles[pageName] + " | إعدادية كربلاء";

    closeDrawer();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    document.querySelectorAll("[data-page]").forEach(button => {
      const isActive = button.dataset.page === pageName;
      button.setAttribute(
        "aria-current",
        isActive ? "page" : "false"
      );
    });

    if (window.location.hash !== "#" + pageName) {
      history.replaceState(
        { page: pageName },
        "",
        pageName === "home" ? location.pathname : "#" + pageName
      );
    }
  }

  /* ---------- Drawer ---------- */

  function openDrawer() {
    if (!app || !drawer) return;

    app.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");

    if (shade) shade.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!app || !drawer) return;

    app.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");

    if (shade) shade.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
  }

  menuBtn?.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);
  shade?.addEventListener("click", closeDrawer);

  /* ---------- All Page Buttons ---------- */

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");

    if (!button) return;

    const pageName = button.dataset.page;

    if (pageName) {
      navigateTo(pageName);
    }
  });

  /* ---------- Keyboard Support ---------- */

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeDrawer();
    }
  });

  /* ---------- Notification Button ---------- */

  notificationBtn?.addEventListener("click", () => {
    showToast("لا توجد تنبيهات جديدة في هذا النموذج التجريبي");
  });

  /* ---------- Browser Back / Forward ---------- */

  window.addEventListener("popstate", () => {
    const requestedPage = location.hash.replace("#", "");
    navigateTo(pages[requestedPage] ? requestedPage : "home");
  });

  /* ---------- Initial State ---------- */

  function initializePortal() {
    Object.values(pages).forEach(id => {
      const page = document.getElementById(id);
      if (page) page.classList.remove("active");
    });

    const initialPage = location.hash.replace("#", "");

    navigateTo(pages[initialPage] ? initialPage : "home");

    closeDrawer();

    console.info(
      "Karbala School Portal initialized successfully."
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePortal);
  } else {
    initializePortal();
  }
})();

