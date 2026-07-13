const I18N = {
  ko: {
    home: '기본정보', goals: 'SSAFY 목표', career: '커리어', scroll: '아래로 스크롤',
    detail: '상세 보기', close: '닫기', empty: '아직 방명록이 없습니다.', delete: '삭제',
    aboutTitle: '기본 정보', birthdayTitle: '생일로 알아보는 나',
    mbtiTitle: '나의 생각과 성향', hobbiesTitle: '취미', guestbookTitle: '방명록',
    infoNameLabel: '이름', infoNameValue: '김태원',
    infoBirthdayLabel: '생년월일', infoLocationLabel: '거주지', infoLocationValue: '서울 강서구',
    infoMajorLabel: '전공', infoMajorValue: '컴퓨터공학',
    infoHobbiesLabel: '취미', infoHobbiesValue: '운동 · 문제 풀이 · 음악',
    guestNameLabel: '작성자', guestNamePlaceholder: '이름을 입력해 주세요',
    guestMessageLabel: '내용', guestMessagePlaceholder: '방명록 내용을 입력해 주세요', guestSubmit: '등록',
    profileTagWorkout: '🏋️ 운동', profileTagAlgorithm: '💻 알고리즘', profileTagMusic: '🎧 음악'
  },
  en: {
    home: 'About', goals: 'SSAFY Goals', career: 'Career', scroll: 'Scroll down',
    detail: 'View details', close: 'Close', empty: 'No guestbook entries yet.', delete: 'Delete',
    aboutTitle: 'About me', birthdayTitle: 'Birthday, decoded.',
    mbtiTitle: 'How I think.', hobbiesTitle: 'Things I enjoy.', guestbookTitle: 'Guestbook',
    infoNameLabel: 'Name', infoNameValue: 'Kim Taewon',
    infoBirthdayLabel: 'Birthday', infoLocationLabel: 'Location', infoLocationValue: 'Gangseo-gu, Seoul',
    infoMajorLabel: 'Major', infoMajorValue: 'Computer Science',
    infoHobbiesLabel: 'Hobbies', infoHobbiesValue: 'Workout · Problem Solving · Music',
    guestNameLabel: 'Name', guestNamePlaceholder: 'Enter your name',
    guestMessageLabel: 'Message', guestMessagePlaceholder: 'Leave a message', guestSubmit: 'Submit',
    profileTagWorkout: '🏋️ Workout', profileTagAlgorithm: '💻 Algorithms', profileTagMusic: '🎧 Music'
  }
};

const store = {
  get(k, f = null) { try { const v = localStorage.getItem(k); return v === null ? f : JSON.parse(v); } catch { return f; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
};

window.App = { lang: store.get('language', 'ko'), t(k) { return I18N[this.lang]?.[k] || k; }, store, refresh: [] };

(function () {
  const root = document.documentElement;
  const saved = store.get('theme');
  root.classList.toggle('dark', saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);

  const applyLang = () => {
    App.lang = store.get('language', 'ko');
    root.lang = App.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = App.t(el.dataset.i18n));
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder = App.t(el.dataset.i18nPlaceholder));
    App.refresh.forEach(fn => fn());
  };

  document.addEventListener('DOMContentLoaded', () => {
    applyLang();
    const nav = document.querySelector('.nav');
    addEventListener('scroll', () => nav?.classList.toggle('scrolled', scrollY > 12), { passive: true });
    document.querySelector('[data-theme]')?.addEventListener('click', () => {
      root.classList.toggle('dark');
      store.set('theme', root.classList.contains('dark') ? 'dark' : 'light');
    });
    document.querySelector('[data-lang]')?.addEventListener('click', () => {
      store.set('language', App.lang === 'ko' ? 'en' : 'ko');
      applyLang();
    });
    const links = document.querySelector('.links');
    document.querySelector('[data-menu]')?.addEventListener('click', e => {
      const open = links.classList.toggle('open');
      e.currentTarget.setAttribute('aria-expanded', open);
    });
    const file = location.pathname.split('/').pop() || 'index.html';
    document.querySelector(`.links a[href="${file}"]`)?.classList.add('active');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('visible')), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  });
})();
