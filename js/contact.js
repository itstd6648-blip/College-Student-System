const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  const nameRegex = /^[A-Za-z\u0600-\u06FF ]+$/;

  if (!nameRegex.test(name)) {
    msg.textContent = "❌ الاسم يجب أن يحتوي على أحرف فقط";
    return;
  }

  msg.textContent = "✅ تم الإرسال بنجاح";
  form.reset();
});
