const state = {
  user: null,
  activeTab: "schedule",
  selectedDay: "Пн",
  hwFilter: "all",
  gradeView: "current",
  schedule: {
    "Пн": [
      { time: "08:30 – 09:15", subject: "Алгебра", room: "Каб. 304", hw: "№ 214, 215 (письменно)" },
      { time: "09:25 – 10:10", subject: "Русский язык", room: "Каб. 210", hw: "Упр. 118, выучить правило" },
      { time: "10:30 – 11:15", subject: "Физика", room: "Каб. 401", hw: "ЦДЗ: Законы Ньютона" },
      { time: "11:35 – 12:20", subject: "Английский язык", room: "Каб. 112", hw: "WB p. 34 ex. 1-3" }
    ],
    "Вт": [
      { time: "08:30 – 09:15", subject: "История", room: "Каб. 205", hw: "§ 14, ответить на вопросы" },
      { time: "09:25 – 10:10", subject: "Геометрия", room: "Каб. 304", hw: "ЦДЗ: Подобие треугольников" },
      { time: "10:30 – 11:15", subject: "Информатика", room: "Каб. 315", hw: "Подготовиться к тесту" }
    ],
    "Ср": [
      { time: "08:30 – 09:15", subject: "Литература", room: "Каб. 210", hw: "Читать главы 1-3" },
      { time: "09:25 – 10:10", subject: "Химия", room: "Каб. 408", hw: "§ 19, задачи 1-2" },
      { time: "10:30 – 11:15", subject: "Обществознание", room: "Каб. 205", hw: "Эссе по теме урока" }
    ],
    "Чт": [
      { time: "08:30 – 09:15", subject: "Биология", room: "Каб. 412", hw: "§ 22, таблица в тетради" },
      { time: "09:25 – 10:10", subject: "Алгебра", room: "Каб. 304", hw: "№ 220 (а, б)" }
    ],
    "Пт": [
      { time: "08:30 – 09:15", subject: "География", room: "Каб. 218", hw: "Контурная карта стр. 8" },
      { time: "09:25 – 10:10", subject: "Физкультура", room: "Спортзал", hw: "Спортивная форма" }
    ]
  },
  homeworks: [
    {
      id: 1,
      subject: "Физика",
      title: "ЦДЗ: Законы Ньютона",
      due: "На завтра",
      isCdz: true,
      done: false,
      score: null,
      questions: [
        { q: "Какая формула выражает второй закон Ньютона?", options: ["F = m · a", "E = m · c²", "p = m · v"], correct: 0 },
        { q: "Единица измерения силы в СИ?", options: ["Джоуль", "Ньютон", "Ватт"], correct: 1 }
      ]
    },
    {
      id: 2,
      subject: "Геометрия",
      title: "ЦДЗ: Подобие треугольников",
      due: "Через 2 дня",
      isCdz: true,
      done: false,
      score: null,
      questions: [
        { q: "Отношение площадей подобных треугольников равно...", options: ["k", "k²", "2k"], correct: 1 }
      ]
    },
    {
      id: 3,
      subject: "Алгебра",
      title: "№ 214, 215 (письменно)",
      due: "На завтра",
      isCdz: false,
      done: true,
      score: null
    },
    {
      id: 4,
      subject: "Русский язык",
      title: "Упр. 118, выучить правило",
      due: "На завтра",
      isCdz: false,
      done: false,
      score: null
    }
  ],
  grades: [
    { subject: "Алгебра", current: [5, 4, 5, 5], final: { q1: 5, q2: 5, year: 5 } },
    { subject: "Русский язык", current: [4, 4, 5, 4], final: { q1: 4, q2: 4, year: 4 } },
    { subject: "Физика", current: [5, 5, 4], final: { q1: 5, q2: 5, year: 5 } },
    { subject: "Английский язык", current: [5, 4, 5, 5], final: { q1: 5, q2: 5, year: 5 } },
    { subject: "История", current: [4, 3, 4, 4], final: { q1: 4, q2: 4, year: 4 } }
  ]
};

// Элементы
const authScreen = document.getElementById("auth-screen");
const mainScreen = document.getElementById("main-screen");
const guModal = document.getElementById("gu-modal");
const cdzModal = document.getElementById("cdz-modal");

function login(name, cls) {
  state.user = { name: name || "Алексей Смирнов", cls: cls || "9А" };
  document.getElementById("header-subtitle").textContent = `${state.user.name} • ${state.user.cls}`;
  authScreen.classList.remove("active");
  mainScreen.classList.add("active");
  renderAll();
}

document.getElementById("gosuslugi-btn").addEventListener("click", () => {
  guModal.classList.remove("hidden");
});

document.getElementById("close-gu-modal").addEventListener("click", () => {
  guModal.classList.add("hidden");
});

document.getElementById("gu-confirm-btn").addEventListener("click", () => {
  guModal.classList.add("hidden");
  login("Алексей Смирнов", "9А");
});

document.getElementById("demo-login-btn").addEventListener("click", () => {
  const name = document.getElementById("student-name").value.trim();
  const cls = document.getElementById("student-class").value.trim();
  login(name, cls);
});

document.getElementById("logout-btn").addEventListener("click", () => {
  mainScreen.classList.remove("active");
  authScreen.classList.add("active");
});

// Навигация по вкладкам
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    state.activeTab = tab;
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
    document.getElementById(`tab-${tab}`).classList.add("active");

    const titles = { schedule: "Расписание", homework: "ДЗ и ЦДЗ", grades: "Оценки" };
    document.getElementById("header-title").textContent = titles[tab];
  });
});

// Фильтры ДЗ
document.querySelectorAll("[data-hw-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.hwFilter = btn.dataset.hwFilter;
    document.querySelectorAll("[data-hw-filter]").forEach((b) => b.classList.toggle("active", b === btn));
    renderHomework();
  });
});

// Переключатель оценок
document.querySelectorAll("[data-grade-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.gradeView = btn.dataset.gradeView;
    document.querySelectorAll("[data-grade-view]").forEach((b) => b.classList.toggle("active", b === btn));
    renderGrades();
  });
});

function renderSchedule() {
  const days = Object.keys(state.schedule);
  const selector = document.getElementById("day-selector");
  selector.innerHTML = days
    .map((d) => {
      const count = (state.schedule[d] || []).length;
      return `<button class="day-pill ${d === state.selectedDay ? "active" : ""}" data-day="${d}">
        <span>${d}</span>
        <span class="day-count">${count} ур.</span>
      </button>`;
    })
    .join("");

  selector.querySelectorAll(".day-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedDay = btn.dataset.day;
      renderSchedule();
    });
  });

  const list = document.getElementById("schedule-list");
  list.className = "timeline";
  const lessons = state.schedule[state.selectedDay] || [];
  list.innerHTML = lessons
    .map((l, idx) => {
      const isCurrent = state.selectedDay === "Пн" && idx === 1;
      return `
      <div class="timeline-item ${isCurrent ? "is-current" : ""}" style="animation-delay: ${idx * 60}ms">
        <span class="timeline-dot"></span>
        <div class="timeline-header">
          <div class="lesson-num-badge">
            <span class="lesson-num">${idx + 1}</span>
            <span class="lesson-time">${l.time}</span>
            ${isCurrent ? '<span class="now-pill">Сейчас</span>' : ""}
          </div>
          <span class="lesson-room">${l.room}</span>
        </div>
        <div class="lesson-title">${l.subject}</div>
        <div class="lesson-hw">📌 ${l.hw}</div>
      </div>`;
    })
    .join("");
}

function renderHomework() {
  const list = document.getElementById("homework-list");
  let items = state.homeworks;
  if (state.hwFilter === "cdz") items = items.filter((i) => i.isCdz);
  if (state.hwFilter === "todo") items = items.filter((i) => !i.done);

  list.innerHTML = items
    .map((hw) => {
      const statusBadge = hw.done
        ? `<span class="badge badge-done">Выполнено${hw.score ? ` (${hw.score})` : ""}</span>`
        : `<span class="badge badge-todo">Не сделано</span>`;
      const cdzBadge = hw.isCdz ? `<span class="badge badge-cdz">ЦДЗ</span>` : "";

      const actionBtn = hw.isCdz
        ? `<button class="btn-small" onclick="openCdz(${hw.id})">${hw.done ? "Пройти заново" : "Выполнить ЦДЗ"}</button>`
        : `<button class="btn-small secondary" onclick="toggleHw(${hw.id})">${hw.done ? "Отменить" : "Отметить сделанным"}</button>`;

      return `
        <div class="card">
          <div class="lesson-top">
            <span class="lesson-time">${hw.subject} • ${hw.due}</span>
            <div>${cdzBadge} ${statusBadge}</div>
          </div>
          <div class="lesson-title">${hw.title}</div>
          <div class="hw-actions">${actionBtn}</div>
        </div>`;
    })
    .join("");
}

window.toggleHw = function (id) {
  const item = state.homeworks.find((h) => h.id === id);
  if (item) {
    item.done = !item.done;
    renderHomework();
  }
};

window.openCdz = function (id) {
  const hw = state.homeworks.find((h) => h.id === id);
  if (!hw) return;

  document.getElementById("cdz-modal-title").textContent = hw.title;
  const body = document.getElementById("cdz-modal-body");
  const answers = {};

  body.innerHTML =
    hw.questions
      .map(
        (q, qi) => `
      <div class="quiz-question">
        <div><strong>${qi + 1}. ${q.q}</strong></div>
        ${q.options
          .map(
            (opt, oi) =>
              `<button class="quiz-option" data-qi="${qi}" data-oi="${oi}">${opt}</button>`
          )
          .join("")}
      </div>`
      )
      .join("") + `<button id="submit-cdz-btn" class="btn-primary">Завершить и отправить</button>`;

  body.querySelectorAll(".quiz-option").forEach((optBtn) => {
    optBtn.addEventListener("click", () => {
      const qi = Number(optBtn.dataset.qi);
      const oi = Number(optBtn.dataset.oi);
      answers[qi] = oi;
      body.querySelectorAll(`.quiz-option[data-qi="${qi}"]`).forEach((b) => b.classList.remove("selected"));
      optBtn.classList.add("selected");
    });
  });

  document.getElementById("submit-cdz-btn").addEventListener("click", () => {
    let correctCount = 0;
    hw.questions.forEach((q, qi) => {
      if (answers[qi] === q.correct) correctCount++;
    });
    hw.done = true;
    hw.score = `${correctCount}/${hw.questions.length}`;
    cdzModal.classList.add("hidden");
    renderHomework();
  });

  cdzModal.classList.remove("hidden");
};

document.getElementById("close-cdz-modal").addEventListener("click", () => {
  cdzModal.classList.add("hidden");
});

function renderGrades() {
  const list = document.getElementById("grades-list");
  if (state.gradeView === "current") {
    list.innerHTML = state.grades
      .map((g) => {
        const avg = (g.current.reduce((a, b) => a + b, 0) / g.current.length).toFixed(2);
        const chips = g.current.map((n) => `<span class="grade-chip g-${n}">${n}</span>`).join("");
        return `
          <div class="card">
            <div class="lesson-top">
              <div class="lesson-title">${g.subject}</div>
              <span class="avg-pill">Ср. балл: ${avg}</span>
            </div>
            <div class="grades-row">${chips}</div>
          </div>`;
      })
      .join("");
  } else {
    list.innerHTML = state.grades
      .map(
        (g) => `
        <div class="card">
          <div class="lesson-title">${g.subject}</div>
          <div class="grades-row">
            <div><small class="muted">1 четв.</small><div class="grade-chip g-${g.final.q1}">${g.final.q1}</div></div>
            <div><small class="muted">2 четв.</small><div class="grade-chip g-${g.final.q2}">${g.final.q2}</div></div>
            <div><small class="muted">Год</small><div class="grade-chip g-${g.final.year}">${g.final.year}</div></div>
          </div>
        </div>`
      )
      .join("");
  }
}

function renderAll() {
  renderSchedule();
  renderHomework();
  renderGrades();
}
