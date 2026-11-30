// 손찬희 포트폴리오 동작 스크립트
(function () {
  var root = document.documentElement;

  // 1) 다크 모드: 저장된 설정 또는 시스템 설정을 따름
  var themeBtn = document.getElementById('themeBtn');
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    themeBtn.innerHTML = t === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  }
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // 2) 모바일 메뉴 열고 닫기
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () { menu.classList.toggle('open'); });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { menu.classList.remove('open'); });
  });

  // 3) 스크롤하면 메뉴에 그림자, 맨 위로 버튼 표시
  var nav = document.getElementById('nav');
  var toTop = document.getElementById('toTop');
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('scrolled', y > 10);
    toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // 4) 지금 보고 있는 섹션을 메뉴에서 강조
  var links = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) spy.observe(s); });

    // 5) 스크롤할 때 카드가 부드럽게 나타나기
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); rev.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  // 6) 첫 화면 문구가 타이핑되듯 바뀌기
  var typed = document.getElementById('typed');
  var phrases = ['클라우드 엔지니어를 준비하고 있습니다', 'IT 운영 · 보안 거버넌스 7년', 'AWS · IAM · ITAM'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    var p = 0, i = phrases[0].length, deleting = true;
    setTimeout(function tick() {
      var word = phrases[p];
      if (deleting) {
        i--;
        if (i <= 0) { deleting = false; p = (p + 1) % phrases.length; }
      } else {
        i++;
        if (i >= phrases[p].length) { deleting = true; typed.textContent = phrases[p]; return setTimeout(tick, 2200); }
      }
      typed.textContent = phrases[p].slice(0, Math.max(i, 0));
      setTimeout(tick, deleting ? 35 : 80);
    }, 2500);
  }

  // 7) 바닥글 연도
  document.getElementById('year').textContent = new Date().getFullYear();
})();
