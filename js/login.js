function login() {
  const id = document.getElementById("studentId").value;
  const password = document.getElementById("password").value;

  // بيانات اختبار مطلوبة في المشروع
  if (id === "1234" && password === "12345678") {

    const student = {
      id: "1234",
      name: "طالب تقنية المعلومات",
      department: "كلية تقنية المعلومات",
      image: "assets/student.png"
    };

    localStorage.setItem("loggedStudent", JSON.stringify(student));
    localStorage.removeItem("studentSubjects"); // تفريغ قديم

    window.location.href = "subjects.html";
  } else {
    alert("الرقم الدراسي أو كلمة المرور غير صحيحة");
  }
}
