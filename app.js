const body=document.body,drawer=document.getElementById('drawer'),shade=document.getElementById('shade'),toast=document.getElementById('toast');
function close(){body.classList.remove('open')}
document.getElementById('menuBtn').onclick=()=>body.classList.add('open');
document.getElementById('closeBtn').onclick=close;shade.onclick=close;
let toastTimer;document.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',()=>{const page=el.dataset.page;close();toast.textContent=page==='الرئيسية'?'أنت في الصفحة الرئيسية':`قسم «${page}» جاهز للتصميم في المرحلة التالية`;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300)}));
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch((error) => {
        console.error("Service Worker registration failed:", error);
      });
  });
}
