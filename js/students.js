document.addEventListener("DOMContentLoaded", () => {
  const studentId = localStorage.getItem("currentStudent");
  const key = "courses_" + studentId;

  let courses = JSON.parse(localStorage.getItem(key)) || [];
  const tbody = document.querySelector("#studentCourses tbody");

  function render() {
    tbody.innerHTML = "";

    if (courses.length === 0) {
      tbody.innerHTML = `<tr><td colspan="3">لا توجد مواد مسجلة</td></tr>`;
      return;
    }

    courses.forEach((course, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${course.name}</td>
        <td>${course.hours}</td>
        <td>
          <button onclick="removeCourse(${index})">حذف</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  window.removeCourse = function(index) {
    if (confirm("هل تريد حذف هذا المقرر؟")) {
      courses.splice(index, 1);
      localStorage.setItem(key, JSON.stringify(courses));
      render();
    }
  };

  render();
});
