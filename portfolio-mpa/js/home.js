const profile = {
  birth: "1997-05-17",
  mbti: {
    type: "INFP",
    ko: {
      alias: "열정적인 중재자",
      desc: "조용해 보이지만 중요한 일에는 깊게 몰입합니다.",
      strengths: ["공감", "창의성", "몰입"],
      cautions: ["완벽주의", "생각이 많음"],
    },
    en: {
      alias: "The Mediator",
      desc: "Quietly focused and deeply committed to meaningful work.",
      strengths: ["Empathy", "Creativity", "Focus"],
      cautions: ["Perfectionism", "Overthinking"],
    },
  },
  hobbies: [
    {
      icon: "🏋️",
      ko: [
        "헬스",
        "",
        "시작한지 얼마 안됐지만 꾸준히 하고 있습니다.",
        "",
      ],
      en: [
        "Workout",
        "",
        "I only started recently, but I've been doing it steadily.",
        "",
      ],
    },
    {
      icon: "⚾",
      ko: [
        "야구 시청",
        "",
        "한화 이글스 응원합니다.",
        "",
      ],
      en: [
        "Watching Baseball",
        "",
        "I'm cheering for the Hanwha Eagles.",
        "",
      ],
    },
    {
      icon: "🎮",
      ko: [
        "게임",
        "",
        "롤 증바람 즐겨합니다.",
        "",
      ],
      en: [
        "Gaming",
        "",
        "I casually enjoy League of Legends.",
        "",
      ],
    },
  ],
};
function renderHome() {
  const l = App.lang,
    b = new Date(profile.birth + "T00:00:00"),
    now = new Date(),
    age =
      now.getFullYear() -
      b.getFullYear() -
      (now.getMonth() < b.getMonth() ||
      (now.getMonth() === b.getMonth() && now.getDate() < b.getDate())
        ? 1
        : 0),
    next = new Date(now.getFullYear(), b.getMonth(), b.getDate());
  if (next < now) next.setFullYear(now.getFullYear() + 1);
  document.querySelector("#birthInfo").innerHTML =
    `<div class="card"><b>${l === "ko" ? "별자리" : "Zodiac"}</b><p>${b.getMonth() === 4 && b.getDate() <= 20 ? "♉ Taurus / 황소자리" : "Gemini / 쌍둥이자리"}</p></div><div class="card"><b>${l === "ko" ? "태어난 요일" : "Born on"}</b><p>${new Intl.DateTimeFormat(l, { weekday: "long" }).format(b)}</p></div><div class="card"><b>${l === "ko" ? "만 나이 · 다음 생일" : "Age · Next birthday"}</b><p>${age} · ${Math.ceil((next - now) / 86400000)} ${l === "ko" ? "일" : "days"}</p></div>`;
  const m = profile.mbti[l];
  document.querySelector("#mbti").innerHTML =
    `<div class="avatar">${profile.mbti.type}</div><div><h3>${profile.mbti.type} · ${m.alias}</h3><p class="muted">${m.desc}</p><div class="chips">${m.strengths.map((x) => `<span class="chip">+ ${x}</span>`).join("")}${m.cautions.map((x) => `<span class="chip">! ${x}</span>`).join("")}</div></div>`;
  document.querySelector("#hobbies").innerHTML = profile.hobbies
    .map((h, i) => {
      const x = h[l];
      return `<button class="card" aria-expanded="false" onclick="this.setAttribute('aria-expanded',this.getAttribute('aria-expanded')!=='true')"><span style="font-size:36px">${h.icon}</span><h3>${x[0]}</h3><p>${x[1]}</p><p class="muted">${x[3]}</p><p class="tmi">${x[2]}</p></button>`;
    })
    .join("");
}
function guestbook() {
  const key = "guestbook",
    list = App.store.get(key, []);
  const out = document.querySelector("#entries");
  out.innerHTML = list.length
    ? list
        .map(
          (x) =>
            `<article class="card"><div class="entry-head"><b>${escapeHtml(x.name)}</b><small class="muted">${new Date(x.date).toLocaleString(App.lang)}</small></div><p>${escapeHtml(x.message)}</p><button data-id="${x.id}">${App.t("delete")}</button></article>`,
        )
        .join("")
    : `<p class="muted">${App.t("empty")}</p>`;
  out.querySelectorAll("[data-id]").forEach(
    (b) =>
      (b.onclick = () => {
        if (confirm(App.lang === "ko" ? "삭제할까요?" : "Delete this entry?")) {
          App.store.set(
            key,
            list.filter((x) => x.id !== b.dataset.id),
          );
          guestbook();
        }
      }),
  );
}
function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}
document.addEventListener("DOMContentLoaded", () => {
  App.refresh.push(renderHome, guestbook);
  renderHome();
  guestbook();
  document.querySelector("#guestForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target),
      name = fd.get("name").trim(),
      message = fd.get("message").trim();
    if (!name || !message)
      return alert(
        App.lang === "ko"
          ? "이름과 내용을 입력해 주세요."
          : "Please enter a name and message.",
      );
    const list = App.store.get("guestbook", []);
    list.unshift({
      id: crypto.randomUUID?.() || String(Date.now()),
      name,
      message,
      date: new Date().toISOString(),
    });
    App.store.set("guestbook", list);
    window.dispatchEvent(new CustomEvent("guestbook-entry-created"));
    e.target.reset();
    guestbook();
  };
});
