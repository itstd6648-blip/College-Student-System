const student = JSON.parse(localStorage.getItem("currentStudent"));

if (!student) {
  alert("يجب تسجيل الدخول أولاً");
  location.href = "login.html";
}

const table = document.getElementById("courseTable");
const key = "courses_" + student.id;

let courses = JSON.parse(localStorage.getItem(key)) || [];

function render() {
  table.innerHTML = "";
  courses.forEach((c, i) => {
    table.innerHTML += `
      <tr>
        <td>${c}</td>
        <td><button onclick="removeCourse(${i})">حذف</button></td>
      </tr>
    `;
  });
}

function addCourse() {
  const select = document.getElementById("courseSelect");
  if (!select.value) return alert("اختر مادة");

  courses.push(select.value);
  localStorage.setItem(key, JSON.stringify(courses));
  render();
}

function removeCourse(i) {
  if (confirm("هل تريد حذف المادة؟")) {
    courses.splice(i, 1);
    localStorage.setItem(key, JSON.stringify(courses));
    render();
  }
}
function saveSubjects() {
  const checked = document.querySelectorAll(
    '.subjects-table input[type="checkbox"]:checked'
  );

  if (checked.length === 0) {
    alert("يرجى اختيار مادة واحدة على الأقل");
    return;
  }

  const subjects = [];
  checked.forEach(cb => {
    const row = cb.closest("tr");
    subjects.push({
      name: row.cells[1].innerText,
      final: row.cells[2].innerText,
      group: row.cells[3].innerText
    });
  });

  localStorage.setItem("subjects", JSON.stringify(subjects));
  window.location.href = "profile.html";
}
