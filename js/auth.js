const form = document.getElementById("loginForm");
const showPass = document.getElementById("showPass");

showPass.onclick = () => {
  password.type = password.type === "password" ? "text" : "password";
};

form.onsubmit = function (e) {
  e.preventDefault();

  const id = studentId.value.trim();
  const pass = password.value.trim();

  // بيانات اختبار (حسب المطلوب)
  if (id === "1234" && pass === "12345678") {

    const student = {
      id: "1234",
      name: "طالب تقنية المعلومات",
      department: "تقنية المعلومات",
      image: "assets/student.png"
    };

    localStorage.setItem("currentStudent", JSON.stringify(student));
    location.href = "subjects.html";

  } else {
    alert("الرقم الدراسي أو كلمة المرور غير صحيحة");
  }
};
