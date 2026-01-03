const courseForm = document.getElementById("courseForm");
const coursesTable = document.getElementById("coursesTable");

let courses = JSON.parse(localStorage.getItem("courses")) || [];

function renderCourses() {
  coursesTable.innerHTML = "";
  courses.forEach((c, index) => {
    coursesTable.innerHTML += `
      <tr>
        <td>${c.id}</td>
        <td>${c.name}</td>
        <td>${c.hours}</td>
        <td>${c.status}</td>
        <td>
          <button onclick="editCourse(${index})">تعديل</button>
        </td>
      </tr>
    `;
  });
}

courseForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const course = {
    id: courseId.value,
    name: courseName.value,
    hours: courseHours.value,
    status: courseStatus.value
  };

  const index = courses.findIndex(c => c.id === course.id);

  if (index !== -1) {
    courses[index] = course;
    alert("تم تعديل المقرر");
  } else {
    courses.push(course);
    alert("تم إضافة المقرر");
  }

  localStorage.setItem("courses", JSON.stringify(courses));
  courseForm.reset();
  renderCourses();
});

function editCourse(index) {
  const c = courses[index];
  courseId.value = c.id;
  courseName.value = c.name;
  courseHours.value = c.hours;
  courseStatus.value = c.status;
}

renderCourses();
