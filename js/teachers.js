const form = document.getElementById("teacherForm");
const table = document.getElementById("teachersTable");

let teachers = JSON.parse(localStorage.getItem("teachers")) || [];

function renderTeachers() {
  table.innerHTML = "";
  teachers.forEach((t, index) => {
    table.innerHTML += `
      <tr>
        <td>${t.id}</td>
        <td>${t.name}</td>
        <td>${t.title}</td>
        <td>${t.degree}</td>
        <td>
          <button onclick="editTeacher(${index})">تعديل</button>
        </td>
      </tr>
    `;
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const teacher = {
    id: teacherId.value,
    name: teacherName.value,
    admin: teacherAdmin.value,
    title: teacherTitle.value,
    degree: teacherDegree.value
  };

  const index = teachers.findIndex(t => t.id === teacher.id);

  if (index !== -1) {
    teachers[index] = teacher;
    alert("تم تعديل المعلم");
  } else {
    teachers.push(teacher);
    alert("تم إضافة المعلم");
  }

  localStorage.setItem("teachers", JSON.stringify(teachers));
  form.reset();
  renderTeachers();
});

function editTeacher(index) {
  const t = teachers[index];
  teacherId.value = t.id;
  teacherName.value = t.name;
  teacherAdmin.value = t.admin;
  teacherTitle.value = t.title;
  teacherDegree.value = t.degree;
}

renderTeachers();
