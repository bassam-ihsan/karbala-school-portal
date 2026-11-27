
const body = document.body;
const drawer = document.getElementById("drawer");
const shade = document.getElementById("shade");
const toast = document.getElementById("toast");

const schoolLogo = "./assets/school-logo-icon.png";

const portals = {
  "الجدول الأسبوعي": {
    icon: "📅",
    color: "#e7f3fc",
    description: "تابع حصصك ودروسك خلال أيام الأسبوع",
    items: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"]
  },

  "الجدول اليومي": {
    icon: "🗓️",
    color: "#e7f3fc",
    description: "تعرف على دروسك لهذا اليوم",
    items: ["الحصة الأولى", "الحصة الثانية", "الحصة الثالثة", "الحصة الرابعة", "الحصة الخامسة"]
  },

  "التواصل مع المدرسين": {
    icon: "💬",
    color: "#edf4d9",
    description: "بوابة التواصل المدرسي",
    items: ["اختيار المدرس", "الرسائل", "المحادثات"]
  },

  "التبليغات العلمية": {
    icon: "🎓",
    color: "#f7f0df",
    description: "آخر الأخبار والتعليمات العلمية",
    items: ["التبليغات الجديدة", "الواجبات", "مواعيد الامتحانات"]
  },

  "التبليغات الإدارية": {
    icon: "📢",
    color: "#f0edfa",
    description: "إعلانات وتوجيهات إدارة المدرسة",
    items: ["إعلانات الإدارة", "التوجيهات", "الأخبار المدرسية"]
  },

  "المكتبة الإلكترونية": {
    icon: "📚",
    color: "#e5f3ed",
    description: "مكتبة المواد والمصادر الدراسية",
    items: ["الكتب المدرسية", "الملخصات", "المصادر التعليمية"]
  },

  "عن المدرسة": {
    icon: "🏫",
    color: "#eaf0f2",
    description: "إعدادية كربلاء، تاريخ من العلم والمعرفة",
    items: ["تاريخ المدرسة", "تأسست سنة 1930", "رسالة المدرسة"]
  },

  "معلومات الطالب": {
    icon: "👨‍🎓",
    color: "#e7f3fc",
    description: "المعلومات الدراسية للطالب",
    items: ["الاسم", "الصف", "الشعبة"]
  }
};

function closeMenu() {
  body.classList.remove("open");
}

document.getElementById("menuBtn").onclick = () => {
  body.classList.add("open");
};

document.getElementById("closeBtn").onclick = closeMenu;
shade.onclick = closeMenu;

let portalPage = null;

function showPortal(name) {
  const portal = portals[name];

  if (!portal) {
    showToast("هذا القسم قيد التجهيز");
    return;
  }

  closeMenu();

  if (!portalPage) {
    portalPage = document.createElement("main");
    portalPage.id = "portalPage";
    document.body.appendChild(portalPage);
  }

  const rows = portal.items.map((item, index) => `
    <div class="portal-row">
      <span class="portal-number">${index + 1}</span>
      <span>${item}</span>
      <span class="portal-arrow">←</span>
    </div>
  `).join("");

  portalPage.innerHTML = `
    <header class="portal-header">
      <button class="portal-back" id="portalBack">→</button>

      <div class="portal-brand">
        <img src="${schoolLogo}" alt="شعار إعدادية كربلاء">
        <div>
          <b>إعدادية كربلاء</b>
          <small>البوابة المدرسية</small>
        </div>
      </div>
    </header>

    <section class="portal-hero" style="background:${portal.color}">
      <div class="portal-symbol">${portal.icon}</div>
      <span>بوابة المدرسة</span>
      <h1>${name}</h1>
      <p>${portal.description}</p>
    </section>

    <section class="portal-content">
      <h2>الخدمات المتاحة</h2>
      <div class="portal-list">
        ${rows}
      </div>

      <div class="portal-notice">
        <span>ℹ️</span>
        <div>
          <b>تنويه</b>
          <p>هذه البوابة في مرحلة التصميم والتجهيز، وستُفعّل خدماتها بعد إعداد البيانات والنظام.</p>
        </div>
      </div>
    </section>

    <footer class="portal-footer">
      إعدادية كربلاء • منذ 1930
    </footer>
  `;

  document.querySelector(".app").style.display = "none";
  document.getElementById("portalBack").onclick = goHome;

  window.scrollTo(0, 0);
}

function goHome() {
  if (portalPage) {
    portalPage.remove();
    portalPage = null;
  }

  document.querySelector(".app").style.display = "";
  window.scrollTo(0, 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.portalToastTimer);

  window.portalToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.page;

    if (name === "الرئيسية") {
      goHome();
      closeMenu();
      return;
    }

    showPortal(name);
  });
});

// تسجيل Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch(error => {
        console.error("Service Worker error:", error);
      });
  });
}
