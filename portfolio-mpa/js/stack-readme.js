// GitHub 프로필 README 스타일로 보여줄 핵심 기술만 관리합니다.
const conciseSkills = {
  Main: [
    { name: 'Java', icon: 'J', color: 'orange' },
    { name: 'Spring', icon: '◉', color: 'green' },
    { name: 'Spring Boot', icon: '◉', color: 'green' },
    { name: 'MySQL', icon: '♨', color: 'blue' }
  ],
  Sub: [
    { name: 'JavaScript', icon: 'JS', color: 'yellow' },
    { name: 'Python', icon: '●', color: 'blue' },
    { name: 'MongoDB', icon: '♦', color: 'green' },
    { name: 'HTML5', icon: '▣', color: 'red' },
    { name: 'CSS3', icon: 'CSS', color: 'cyan' }
  ],
  'Tools & Infra': [
    { name: 'Docker', icon: '◆', color: 'sky' },
    { name: 'GitHub Actions', icon: '⑂', color: 'sky' },
    { name: 'Git', icon: '◇', color: 'red' },
    { name: 'GitHub', icon: '●', color: 'black' }
  ]
};

let selectedCareerProject = 0;

function renderCareer() {
  const language = App.lang;
  const stackContainer = document.querySelector('#skills');
  const projectContainer = document.querySelector('#projects');

  if (stackContainer) {
    stackContainer.innerHTML = Object.entries(conciseSkills).map(([category, items]) => `
      <section class="readme-category">
        <h3>${category}</h3>
        <div class="tech-badges">
          ${items.map(skill => `<span class="tech-badge ${skill.color}">${skill.name}</span>`).join('')}
        </div>
      </section>
    `).join('');
  }

  if (!projectContainer) return;
  const visibleProjects = projects.slice(0, 3);
  const selectedProject = visibleProjects[selectedCareerProject] || visibleProjects[0];
  const textIndex = language === 'ko' ? 0 : 1;
  const labels = language === 'ko'
    ? { role: '담당 역할', core: '핵심 구현', learned: '배운 점', stack: '기술 스택' }
    : { role: 'Role', core: 'Core work', learned: 'Lessons', stack: 'Tech stack' };

  projectContainer.innerHTML = `
    <div class="project-list" role="tablist" aria-label="Projects">
      ${visibleProjects.map((project, index) => `
        <button class="project-tab ${selectedCareerProject === index ? 'active' : ''}" data-project-tab="${index}" role="tab" aria-selected="${selectedCareerProject === index}">
          <span>PROJECT ${String(index + 1).padStart(2, '0')}</span>
          <strong>${project.name[textIndex]}</strong>
        </button>
      `).join('')}
    </div>
    <article class="project-panel" role="tabpanel" aria-live="polite">
      <h3>${selectedProject.name[textIndex]}</h3>
      <p class="project-summary muted">${selectedProject.desc[textIndex]}</p>
      <dl>
        <div class="project-meta"><dt>${labels.role}</dt><dd>${selectedProject.role[textIndex]}</dd></div>
        <div class="project-meta"><dt>${labels.core}</dt><dd>${selectedProject.core[textIndex]}</dd></div>
        <div class="project-meta"><dt>${labels.learned}</dt><dd>${selectedProject.learn[textIndex]}</dd></div>
        <div class="project-meta"><dt>${labels.stack}</dt><dd><div class="chips">${selectedProject.tech.map(tech => `<span class="chip">${tech}</span>`).join('')}</div></dd></div>
      </dl>
    </article>`;

  projectContainer.querySelectorAll('[data-project-tab]').forEach(button => {
    button.addEventListener('click', () => {
      selectedCareerProject = Number(button.dataset.projectTab);
      renderCareer();
    });
  });
}
