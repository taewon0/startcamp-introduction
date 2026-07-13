// SSAFY 기간 동안 달성할 목표 데이터
const goals = [
  {
    i: '🧩',
    ko: ['알고리즘 역량 강화', '매일 꾸준히 문제를 풀어, 논리적이고 효율적으로 문제를 해결하는 역량을 키우고 싶습니다.'],
    en: ['Algorithm Skills', 'I solve problems consistently and document my approach to build logical and efficient problem-solving skills.']
  },
  {
    i: '✨',
    ko: ['AI 활용 역량', 'AI를 개발 과정에 올바르게 활용하고 결과를 직접 검증하며, 더 빠르고 정확하게 문제를 해결하고자 합니다.'],
    en: ['Applied AI Skills', 'I use AI responsibly in development and validate its output to solve problems faster and more accurately.']
  },
  {
    i: '🤝',
    ko: ['팀프로젝트', '팀원들과 역할과 일정을 명확히 공유하고 적극적으로 소통하며, 함께 완성도 높은 서비스를 만드는 경험을 쌓고 싶습니다.'],
    en: ['Team Project', 'I communicate roles and schedules clearly with teammates and gain experience building a polished service together.']
  },
  {
    i: '💼',
    ko: ['수료 전 취업', '프로젝트와 포트폴리오를 완성하고 면접을 꾸준히 준비하여, SSAFY 수료 전에 개발자로서 새로운 출발을 시작하고 싶어요.'],
    en: ['Get Hired Before Graduation', 'I complete my projects and portfolio and prepare consistently for interviews to begin my developer career before completing SSAFY.']
  }
];

let selected = null;

function renderGoals() {
  const language = App.lang;
  const timeline = document.querySelector('#timeline');
  if (!timeline) return;

  timeline.innerHTML = goals.map((goal, index) => `
    <button class="node ${selected === index ? 'active' : ''}" data-i="${index}" aria-pressed="${selected === index}">
      <span class="dot">${goal.i}</span><b>${goal[language][0]}</b>
    </button>
  `).join('');

  timeline.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      const clickedIndex = Number(button.dataset.i);
      selected = selected === clickedIndex ? null : clickedIndex;
      renderGoals();
    });
  });

  const detail = document.querySelector('#goalDetail');
  if (!detail) return;
  if (selected === null) {
    detail.innerHTML = '';
    return;
  }

  const goal = goals[selected];
  const content = goal[language];
  detail.innerHTML = `<article class="card" style="text-align:center">
    <span style="font-size:40px">${goal.i}</span><h2>${content[0]}</h2>
    <p class="lead">${content[1]}</p>
  </article>`;
}

document.addEventListener('DOMContentLoaded', () => {
  App.refresh.push(renderGoals);
  renderGoals();
});
