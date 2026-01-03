const departments = [
  { id: 1, name: "علوم الحاسوب", students: 120 },
  { id: 2, name: "نظم المعلومات", students: 90 },
  { id: 3, name: "شبكات والاتصالات", students: 150 }
];

const grid = document.getElementById("departmentsGrid");
const select = document.getElementById("departmentSelect");

// ملء القائمة المنسدلة
departments.forEach(dep => {
  const option = document.createElement("option");
  option.value = dep.id;
  option.textContent = dep.name;
  select.appendChild(option);
});

// عرض البطاقات
function renderDepartments(list) {
  grid.innerHTML = "";
  list.forEach(dep => {
    const card = document.createElement("div");
    card.className = "department-card";
    card.innerHTML = `
      <div class="card-menu">⋮</div>
      <h3>${dep.name}</h3>
      <p>عدد الطلاب: ${dep.students}</p>
      <div class="department-footer">كلية تقنية المعلومات</div>
    `;
    grid.appendChild(card);
  });
}

renderDepartments(departments);

// فلترة حسب القائمة
select.addEventListener("change", () => {
  const filtered = departments.filter(d => d.id == select.value);
  renderDepartments(filtered);
});
