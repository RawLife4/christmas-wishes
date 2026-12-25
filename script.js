// Gentle snowfall
const snow = document.querySelector('.snow');
for (let i = 0; i < 75; i++) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.style.left = Math.random() * 100 + '%';
  flake.style.animationDuration = (8 + Math.random() * 13) + 's';
  flake.style.animationDelay = (-Math.random() * 18) + 's';
  flake.style.opacity = (0.2 + Math.random() * 0.65).toFixed(2);
  flake.style.width = flake.style.height = (1 + Math.random() * 3) + 'px';
  flake.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
  snow.appendChild(flake);
}

// Three distinct screens, switched only by navigation buttons/links
const pages = [...document.querySelectorAll('main > .page')];
function showPage(id) {
  pages.forEach(page => page.classList.toggle('page-active', page.id === id));
  document.querySelectorAll('.nav-link').forEach(link =>
    link.classList.toggle('active', link.getAttribute('href') === '#' + id)
  );
  window.scrollTo({ top: 0, behavior: 'instant' });
  const active = document.getElementById(id);
  active.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  history.replaceState(null, '', '#' + id);
}
document.querySelectorAll('[data-go]').forEach(button =>
  button.addEventListener('click', () => showPage(button.dataset.go))
);
document.querySelectorAll('.nav-link').forEach(link =>
  link.addEventListener('click', event => {
    event.preventDefault();
    showPage(link.getAttribute('href').slice(1));
  })
);

// Switch to the separate wishes screen when the main hero button is clicked.
const openWishesButton = document.querySelector('.primary-btn');
if (openWishesButton) {
  openWishesButton.addEventListener('click', event => {
    event.preventDefault();
    showPage('wishes');
  });
}

showPage('home');

// Reveal elements on the currently displayed page
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Individual full-screen greeting panels
const personalLetters = {
  "Поля": {
    wish: "Желаю тебе побольше счастливых моментов, искренних улыбок и людей рядом, с которыми можно быть собой. Пусть мечты постепенно становятся планами, а планы — приятной реальностью. Не теряй свою особенность и чаще радуйся мелочам.",
    secret: "Пусть в новом году у тебя будет хотя бы одна неожиданная причина улыбнуться в самый обычный день. И пусть таких причин окажется намного больше, чем ты ожидаешь. ♡"
  },
  "Марго": {
    wish: "Желаю тебе вдохновения, уверенности в себе и побольше поводов гордиться тем, чего ты достигаешь. Пусть рядом будут надёжные люди, впереди ждут интересные события, а каждый новый месяц приносит что-то хорошее.",
    secret: "Желаю тебе не откладывать радость на потом. Пусть самые классные моменты случаются не только по праздникам, а просто потому, что жизнь умеет приятно удивлять. ♡"
  },
  "Снежа": {
    wish: "Желаю тебе спокойствия, душевного тепла и множества приятных неожиданностей. Пусть всё, что для тебя важно, получается, а рядом всегда находятся те, кто поддержит, поймёт и разделит хорошие новости.",
    secret: "Пусть этот год подарит тебе воспоминания, к которым захочется возвращаться, и моменты, после которых думаешь: «Вот ради такого всё и было». ♡"
  }
};
const overlay = document.getElementById('letterOverlay');
const closeLetter = () => {
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  document.getElementById('letterSecret').classList.remove('show');
  document.getElementById('secretOpen').querySelector('span').textContent = '＋';
};
document.querySelectorAll('.open-letter-btn').forEach(button => {
  button.addEventListener('click', () => {
    const person = button.dataset.person;
    const letter = personalLetters[person];
    document.getElementById('letterName').textContent = person;
    document.getElementById('letterWish').textContent = letter.wish;
    document.getElementById('letterSecret').textContent = letter.secret;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  });
});
document.getElementById('closeLetter').addEventListener('click', closeLetter);
overlay.querySelector('[data-close-letter]').addEventListener('click', closeLetter);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && overlay.classList.contains('active')) closeLetter(); });
document.getElementById('secretOpen').addEventListener('click', () => {
  const secret = document.getElementById('letterSecret');
  const opened = secret.classList.toggle('show');
  document.getElementById('secretOpen').querySelector('span').textContent = opened ? '−' : '＋';
});

// Gift reveal
const giftBox = document.getElementById('giftBox');
function openGift() {
  giftBox.classList.add('open');
  document.getElementById('giftReveal').classList.add('visible');
  giftBox.querySelector('.tap-hint').textContent = 'СЮРПРИЗ ДЛЯ ВАС';
}
giftBox.addEventListener('click', openGift);
giftBox.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGift(); } });

