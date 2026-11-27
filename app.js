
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

  const titles = {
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
    drawer?.setAttribute("aria-hidden", "true");
    shade?.setAttribute("aria-hidden", "true");
    body.style.overflow = "";
  }

  function openDrawer() {
    body.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");
    shade?.setAttribute("aria-hidden", "false");
    body.style.overflow = "hidden";
  }

  function renderPage(page, updateHistory = true) {
    const isHome = page === "home";

    if (!isHome && !pages[page]) {
      page = "home";
    }

    // إخفاء الصفحة الرئيسية بالكامل عند فتح أي قسم
    if (home) {
      home.style.display = page === "home" ? "block" : "none";
    }

    // إظهار صفحة واحدة فقط
    Object.entries(pages).forEach(([key, id]) => {
      const element = document.getElementById(id);

      if (!element) return;

      element.classList.toggle("active", key === page);
      element.setAttribute(
        "aria-hidden",
        key === page ? "false" : "true"
      );
    });

    currentPage = page;

    document.title = page === "home"
      ? "إعدادية كربلاء | البوابة الإلكترونية"
      : `${titles[page]} | إعدادية كربلاء`;

    closeDrawer();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    if (updateHistory) {
      const newUrl = page === "home"
        ? location.pathname
        : `#${page}`;

      history.pushState({ page }, "", newUrl);
    }
  }

  // التنقل بين الأقسام
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");

    if (!button) return;

    const page = button.dataset.page;

    if (page === "home" || pages[page]) {
      renderPage(page);
    }
  });

  // القائمة الجانبية
  menuBtn?.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);
  shade?.addEventListener("click", closeDrawer);

  // إغلاق القائمة بزر Escape
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeDrawer();
  });

  // الرجوع والتقدم في المتصفح
  window.addEventListener("popstate", event => {
    const page = event.state?.page ||
      location.hash.replace("#", "") ||
      "home";

    renderPage(pages[page] ? page : "home", false);
  });

  // التنبيهات
  document.getElementById("notificationBtn")
    ?.addEventListener("click", () => {
      showToast("لا توجد تنبيهات جديدة حالياً");
    });

  // تشغيل التطبيق
  const firstPage = location.hash.replace("#", "");

  renderPage(
    pages[firstPage] ? firstPage : "home",
    false
  );

  console.info("Karbala School Portal is ready.");
})();
