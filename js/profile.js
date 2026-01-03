document.addEventListener("DOMContentLoaded", () => {

  const student = JSON.parse(localStorage.getItem("loggedStudent"));
  const subjects = JSON.parse(localStorage.getItem("studentSubjects"));

  if (!student) {
    alert("لم يتم تسجيل الدخول");
    window.location.href = "login.html";
    return;
  }

  document.getElementById("studentImage").src = student.image;
  document.getElementById("studentName").textContent = student.name;
  document.getElementById("studentId").textContent = "الرقم: " + student.id;
  document.getElementById("studentDept").textContent = student.department;

  const tbody = document.getElementById("subjectsTable");

  if (subjects) {
    subjects.forEach((s, index) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${s.name}</td>
        <td>${s.hours}</td>
        <td><button onclick="removeSubject(${index})">❌</button></td>
      `;
      tbody.appendChild(tr);
    });
  }
});

function removeSubject(index) {
  let subjects = JSON.parse(localStorage.getItem("studentSubjects"));
  subjects.splice(index, 1);
  localStorage.setItem("studentSubjects", JSON.stringify(subjects));
  location.reload();
}
