const skills = {
  Backend: [
    ["Java", 3, "Spring 기반 서비스"],
    ["Spring Boot", 3, "REST API"],
    ["JPA", 2, "데이터 모델링"],
    ["MyBatis", 2, "SQL 매핑"],
  ],
  Database: [
    ["MySQL", 3, "프로젝트 DB"],
    ["PostgreSQL", 2, "쿼리 작성"],
    ["Redis", 1, "캐시 학습"],
  ],
  DevOps: [
    ["AWS", 2, "배포 경험"],
    ["Docker", 2, "컨테이너화"],
    ["GitHub Actions", 1, "CI 학습"],
  ],
  Frontend: [
    ["HTML", 3, "반응형 UI"],
    ["CSS", 3, "Tailwind"],
    ["JavaScript", 3, "동적 UI"],
  ],
  Tools: [
    ["Git", 3, "협업"],
    ["IntelliJ", 3, "개발 환경"],
    ["Figma", 2, "화면 설계"],
  ],
};
const projects = [
  {
    name: ["모의투자 웹 서비스", "Mock Investment Service"],
    desc: [
      "실시간 투자 흐름을 학습하는 모의투자 서비스",
      "A paper-trading service for learning investment flows",
    ],
    role: ["백엔드 API와 데이터 모델 설계", "Backend APIs and data modeling"],
    tech: ["Java", "Spring", "MySQL"],
    core: ["주문·잔고 처리와 랭킹 구현", "Orders, balances, and rankings"],
    learn: ["트랜잭션과 데이터 정합성", "Transactions and data integrity"],
  },
  {
    name: ["전기차 충전 관리 시스템", "EV Charging Manager"],
    desc: [
      "충전소 상태와 예약을 관리하는 시스템",
      "Charging station status and reservation manager",
    ],
    role: ["예약 기능 개발", "Reservation development"],
    tech: ["Spring Boot", "JPA", "AWS"],
    core: ["예약 충돌 방지", "Reservation conflict prevention"],
    learn: ["동시성 고려", "Concurrency awareness"],
  },
  {
    name: ["러닝·관광 서비스", "Running Travel Service"],
    desc: [
      "코스와 관광지를 연결하는 팀 서비스",
      "A team service connecting routes and attractions",
    ],
    role: ["API 연동과 UI", "API integration and UI"],
    tech: ["JavaScript", "HTML", "CSS"],
    core: ["코스 탐색 경험", "Route discovery UX"],
    learn: ["팀 협업과 사용자 관점", "Teamwork and user perspective"],
  },
  {
    name: ["개인 자기소개 웹사이트", "Personal Portfolio"],
    desc: [
      "반응형 다국어 MPA 포트폴리오",
      "Responsive multilingual MPA portfolio",
    ],
    role: ["기획·디자인·개발", "Planning, design, development"],
    tech: ["HTML", "Tailwind", "JavaScript"],
    core: ["테마·다국어·로컬 저장", "Theme, i18n, local storage"],
    learn: ["접근성과 상태 관리", "Accessibility and state management"],
  },
];
function renderCareer() {
  const l = App.lang,
    labels =
      l === "ko"
        ? [
            "학습 중",
            "사용 경험 있음",
            "프로젝트 활용 가능",
            "익숙하게 활용 가능",
          ]
        : ["Learning", "Used before", "Project ready", "Comfortable"];
  document.querySelector("#skills").innerHTML = Object.entries(skills)
    .map(
      ([cat, items]) =>
        `<div class="card skill-group"><h3>${cat}</h3>${items.map((s) => `<div class="skill-row"><b>${s[0]}</b><div><div class="levels">${[1, 2, 3, 4].map((n) => `<i class="${n <= s[1] ? "on" : ""}"></i>`).join("")}</div><small>${labels[s[1] - 1]}</small></div><span class="muted">${s[2]}</span></div>`).join("")}</div>`,
    )
    .join("");
  document.querySelector("#projects").innerHTML = projects
    .map(
      (p, i) =>
        `<article class="card"><h3>${p.name[l === "ko" ? 0 : 1]}</h3><p class="muted">${p.desc[l === "ko" ? 0 : 1]}</p><div class="chips">${p.tech.map((x) => `<span class="chip">${x}</span>`).join("")}</div><button class="primary" data-project="${i}">${App.t("detail")}</button></article>`,
    )
    .join("");
  document
    .querySelectorAll("[data-project]")
    .forEach((b) => (b.onclick = () => openModal(+b.dataset.project)));
}
function openModal(i) {
  const p = projects[i],
    n = App.lang === "ko" ? 0 : 1,
    m = document.querySelector("#modal");
  m.querySelector(".content").innerHTML =
    `<h2>${p.name[n]}</h2><p>${p.desc[n]}</p><h3>${App.lang === "ko" ? "담당 역할" : "Role"}</h3><p>${p.role[n]}</p><h3>${App.lang === "ko" ? "핵심 구현" : "Core work"}</h3><p>${p.core[n]}</p><h3>${App.lang === "ko" ? "배운 점" : "Lessons"}</h3><p>${p.learn[n]}</p><div class="chips">${p.tech.map((x) => `<span class="chip">${x}</span>`).join("")}</div><p class="muted">${App.lang === "ko" ? "GitHub 링크는 준비 중입니다." : "GitHub link coming soon."}</p>`;
  m.hidden = false;
  document.body.style.overflow = "hidden";
  m.querySelector("[data-close]").focus();
}
function closeModal() {
  document.querySelector("#modal").hidden = true;
  document.body.style.overflow = "";
}
document.addEventListener("DOMContentLoaded", () => {
  App.refresh.push(renderCareer);
  renderCareer();
  const m = document.querySelector("#modal");
  m.querySelector("[data-close]").onclick = closeModal;
  m.onclick = (e) => {
    if (e.target === m) closeModal();
  };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !m.hidden) closeModal();
  });
});
