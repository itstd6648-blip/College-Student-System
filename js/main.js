

window.onload = function () {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    btn.textContent = "☀️";
  }

  btn.onclick = function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      btn.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      btn.textContent = "🌙";
    }
  };
};

function updateDateTime() {
  const now = new Date();

  const optionsDate = {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  };

  const optionsTime = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  };

  const date = now.toLocaleDateString('ar-LY', optionsDate);
  const time = now.toLocaleTimeString('ar-LY', optionsTime);

  const dateTimeElement = document.getElementById('dateTime');
  if (dateTimeElement) {
    dateTimeElement.textContent = `${date} | ${time}`;
  }
}
updateDateTime();
setInterval(updateDateTime, 60000); // تحديث كل دقيقة

// نموذج اتصل بنا
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("تم الإرسال بنجاح");
    contactForm.reset();
  });
}

// الوضع الداكن
const toggle = document.getElementById("themeToggle");

toggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

// عند فتح أي صفحة
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
