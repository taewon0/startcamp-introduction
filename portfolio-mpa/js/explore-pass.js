(function(){
  const KEY='taewon-explore-pass';
  const missions=[
    {id:'home',icon:'◉',ko:['첫인상 발견','기본정보 페이지 방문'],en:['Meet Taewon','Visit the About page']},
    {id:'goals',icon:'◆',ko:['목표 탐험가','SSAFY 목표 페이지 방문'],en:['Goal Explorer','Visit the Goals page']},
    {id:'career',icon:'▦',ko:['커리어 탐험가','커리어 페이지 방문'],en:['Career Explorer','Visit the Career page']},
    {id:'dark',icon:'☾',ko:['야간 탐험가','다크모드 전환하기'],en:['Night Explorer','Switch to dark mode']},
    {id:'english',icon:'文',ko:['글로벌 방문자','영어 모드 전환하기'],en:['Global Visitor','Switch to English']},
    {id:'guestbook',icon:'✎',ko:['첫인상 전달자','방명록 작성하기'],en:['First Impression','Leave a guestbook message']}
  ];
  const blank=()=>({earned:[],celebrated:false});
  function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return{earned:Array.isArray(v.earned)?v.earned:[],celebrated:Boolean(v.celebrated)}}catch{return blank()}}
  let state=load();
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
  const english=()=>document.documentElement.lang==='en';
  const words=()=>english()?{title:'Explore Pass',summary:'Stamps collected',done:'DONE',todo:'TODO',complete:'All missions complete!',sub:'Thanks for exploring my portfolio.',reset:'Reset progress',toast:'Stamp earned'}:{title:'탐험 패스',summary:'모은 스탬프',done:'완료',todo:'도전',complete:'모든 미션을 달성했어요!',sub:'포트폴리오를 둘러봐 주셔서 감사합니다.',reset:'진행도 초기화',toast:'새 스탬프 획득'};
  const root=document.createElement('aside');root.className='explore-pass';root.innerHTML='<button class="explore-pass__trigger" aria-expanded="false"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22"/><circle class="explore-pass__progress" cx="26" cy="26" r="22"/></svg><strong>0/6</strong></button><section class="explore-pass__panel" aria-hidden="true"><header class="explore-pass__header"><div><p class="explore-pass__eyebrow">EXPLORE PASS</p><h2></h2></div><button class="explore-pass__close">×</button></header><div class="explore-pass__summary"><p></p><strong></strong></div><ul class="explore-pass__list"></ul><div class="explore-pass__complete"><strong></strong><p></p></div><button class="explore-pass__reset"></button></section>';
  const toast=document.createElement('div');toast.className='explore-toast';toast.setAttribute('role','status');document.body.append(root,toast);
  const trigger=root.querySelector('.explore-pass__trigger'),panel=root.querySelector('.explore-pass__panel');
  function render(){const w=words(),count=state.earned.length,complete=count===missions.length;root.querySelector('h2').textContent=w.title;root.querySelector('.explore-pass__summary p').textContent=w.summary;root.querySelector('.explore-pass__summary strong').textContent=`${count} / ${missions.length}`;trigger.querySelector('strong').textContent=`${count}/${missions.length}`;root.querySelector('.explore-pass__progress').style.strokeDashoffset=String(138-138*count/missions.length);trigger.classList.toggle('is-complete',complete);root.querySelector('.explore-pass__list').innerHTML=missions.map(m=>{const done=state.earned.includes(m.id),copy=english()?m.en:m.ko;return`<li class="explore-stamp${done?' is-earned':''}"><span class="explore-stamp__icon">${done?'✓':m.icon}</span><div><strong>${copy[0]}</strong><p>${copy[1]}</p></div><span class="explore-stamp__state">${done?w.done:w.todo}</span></li>`}).join('');const box=root.querySelector('.explore-pass__complete');box.classList.toggle('is-visible',complete);box.querySelector('strong').textContent=w.complete;box.querySelector('p').textContent=w.sub;root.querySelector('.explore-pass__reset').textContent=w.reset}
  function open(value){root.classList.toggle('is-open',value);trigger.setAttribute('aria-expanded',String(value));panel.setAttribute('aria-hidden',String(!value))}
  function notify(id){const m=missions.find(x=>x.id===id),copy=english()?m.en:m.ko;toast.innerHTML=`<span>✦</span><div><strong>${words().toast}</strong><small>${copy[0]}</small></div>`;toast.classList.add('is-visible');clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove('is-visible'),2400)}
  function celebrate(){const colors=['#3182f6','#6d5dfc','#ffd43b','#2f9e6f','#ff6b6b'];for(let i=0;i<46;i++){const p=document.createElement('i');p.className='confetti-piece';p.style.left=`${Math.random()*100}vw`;p.style.background=colors[i%colors.length];p.style.setProperty('--drift',`${(Math.random()-.5)*260}px`);p.style.setProperty('--duration',`${1.8+Math.random()*1.8}s`);document.body.appendChild(p);setTimeout(()=>p.remove(),4000)}}
  function earn(id){if(state.earned.includes(id))return;state.earned.push(id);const complete=state.earned.length===missions.length&&!state.celebrated;if(complete)state.celebrated=true;save();render();notify(id);if(complete){celebrate();setTimeout(()=>open(true),500)}}
  trigger.onclick=()=>open(!root.classList.contains('is-open'));root.querySelector('.explore-pass__close').onclick=()=>open(false);root.querySelector('.explore-pass__reset').onclick=()=>{state=blank();save();render()};addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
  // 공통 토글 핸들러가 적용된 다음 미션과 패스 언어를 갱신합니다.
  // 어느 방향으로 전환하든 버튼을 한 번 사용하면 해당 미션이 완료됩니다.
  document.querySelector('[data-theme]')?.addEventListener('click',()=>{
    setTimeout(()=>earn('dark'),0);
  });
  document.querySelector('[data-lang]')?.addEventListener('click',()=>{
    setTimeout(()=>{earn('english');render()},0);
  });
  addEventListener('guestbook-entry-created',()=>earn('guestbook'));
  const file=location.pathname.split('/').pop()||'index.html';
  const pageMission=file==='goals.html'?'goals':file==='career.html'?'career':'home';
  document.addEventListener('DOMContentLoaded',()=>{earn(pageMission);render()});
})();
