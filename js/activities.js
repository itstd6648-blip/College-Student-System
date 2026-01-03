const activities = [
  {
    id: 1,
    title: "ورشة الأمن السيبراني",
    date: "2026-01-01",
    content: "إقامة ورشة تدريبية حول أساسيات الأمن السيبراني."
  },
  {
    id: 2,
    title: "مسابقة البرمجة",
    date: "2026-01-03",
    content: "تنظيم مسابقة برمجية لطلبة تقنية المعلومات."
  }
];

const grid = document.getElementById("activitiesGrid");

function renderActivities() {
  grid.innerHTML = "";

  activities.forEach(activity => {
    const card = document.createElement("div");
    card.className = "activity-card";

    card.innerHTML = `
      <div class="card-header">
        <span class="date">${activity.date}</span>

        <div class="menu-container">
          <button class="menu-btn">⋮</button>
          <ul class="menu">
            <li onclick="viewDetails(${activity.id})">التفاصيل</li>
            <li onclick="deleteActivity(${activity.id})">حذف</li>
          </ul>
        </div>
      </div>

      <h3>${activity.title}</h3>
      <p>${activity.content}</p>
    `;

    grid.appendChild(card);
  });
}

function viewDetails(id) {
  const activity = activities.find(a => a.id === id);
  alert(activity.content);
}

function deleteActivity(id) {
  if (confirm("هل تريد حذف النشاط؟")) {
    const index = activities.findIndex(a => a.id === id);
    activities.splice(index, 1);
    renderActivities();
  }
}

/* التحكم في قائمة الثلاث نقاط */
document.addEventListener("click", e => {
  if (e.target.classList.contains("menu-btn")) {
    const menu = e.target.nextElementSibling;
    menu.style.display = menu.style.display === "block" ? "none" : "block";
  } else {
    document.querySelectorAll(".menu").forEach(m => m.style.display = "none");
  }
});

renderActivities();
