// =========================================================
// DTF — De Todas as Formas  |  app.js
// =========================================================

'use strict';

// ── State ──
const state = {
  user: null,
  activeView: 'feed',
  posts: [],
  activeConv: 0,
};

// ── Fake Data ──
const USERS = [
  { id: 1, name: 'Ana Lima',    handle: '@analima',   avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Cinéfila convicta. Tarkovsky me fez chorar três vezes.',     films: 142, followers: 1280, following: 89 },
  { id: 2, name: 'Lucas Freitas', handle: '@lucasf', avatar: 'https://i.pravatar.cc/150?img=12', bio: 'Roteirista em formação. Godard e café preto.',              films: 88,  followers: 340,  following: 210 },
  { id: 3, name: 'Marina Costa',  handle: '@marinac', avatar: 'https://i.pravatar.cc/150?img=9',  bio: 'Professora de filosofia que acredita que tudo é Bergman.', films: 205, followers: 870,  following: 130 },
  { id: 4, name: 'João Paulo',    handle: '@jpaulo',  avatar: 'https://i.pravatar.cc/150?img=52', bio: 'Escrevo sobre cinema e nada mais importa.',               films: 67,  followers: 190,  following: 340 },
];

const DEMO_POSTS = [
  {
    id: 1,
    author: USERS[2],
    time: '2h atrás',
    body: 'Acabei de rever <strong>Persona</strong> pela quinta vez e ainda me questiono: o que é identidade quando duas consciências se fundem? Bergman transforma a tela em espelho e nos recusa a separação segura do observador.',
    film: '🎬 Persona (1966) — Ingmar Bergman',
    chips: ['#Existencialismo', '#Identidade', '#CinemaSueco'],
    likes: 48,
    comments: 12,
    liked: false,
  },
  {
    id: 2,
    author: USERS[1],
    time: '5h atrás',
    body: 'A câmera de Tarkovsky em <strong>Solaris</strong> não documenta — ela medita. Cada tomada longa é uma oração laica, um convite à paciência filosófica. Quantos filmes contemporâneos ousam confiar tanto no espectador?',
    film: '🎬 Solaris (1972) — Andrei Tarkovsky',
    chips: ['#SciFiFilosófico', '#Tarkovsky', '#PoesiaVisual'],
    likes: 71,
    comments: 19,
    liked: true,
  },
  {
    id: 3,
    author: USERS[3],
    time: '1d atrás',
    body: 'Relendo meus diários de cineclube e percebi: todo grande filme é uma pergunta que a vida nos faz de volta, disfaçada de ficção. <strong>Au Hasard Balthazar</strong> me perguntou se ainda sei reconhecer inocência.',
    film: '🎬 Au Hasard Balthazar (1966) — Robert Bresson',
    chips: ['#Bresson', '#CinemaFrancês', '#Inocência'],
    likes: 33,
    comments: 7,
    liked: false,
  },
];

const CONVERSATIONS = [
  {
    id: 0,
    user: USERS[1],
    online: true,
    preview: 'Você viu o Mulholland Drive?',
    time: '2m',
    unread: 2,
    messages: [
      { from: 1, text: 'Ei! Você viu o Mulholland Drive que recomendei?', time: '14:20' },
      { from: 0, text: 'Sim! Fiquei completamente perdida na primeira metade, mas depois... 😮', time: '14:25' },
      { from: 1, text: 'Exatamente. Lynch cria esse estado de sonho deliberado.', time: '14:26' },
      { from: 1, text: 'Você viu o Mulholland Drive?', time: '14:31' },
    ],
  },
  {
    id: 1,
    user: USERS[2],
    online: false,
    preview: 'O CineClub de quinta está confirmado!',
    time: '1h',
    unread: 0,
    messages: [
      { from: 2, text: 'O CineClub de quinta está confirmado! Às 20h no Discord.', time: '11:00' },
      { from: 0, text: 'Perfeito! Vou preparar umas anotações sobre o tema.', time: '11:05' },
    ],
  },
  {
    id: 2,
    user: USERS[3],
    online: true,
    preview: 'Que diretor você recomenda para iniciantes?',
    time: '3h',
    unread: 1,
    messages: [
      { from: 3, text: 'Olá! Tenho uma turma nova e quero apresentar cinema de autor.', time: '09:30' },
      { from: 0, text: 'Que incrível! Para iniciantes, gosto de começar com Kurosawa.', time: '09:45' },
      { from: 3, text: 'Que diretor você recomenda para iniciantes?', time: '10:00' },
    ],
  },
];

const FILMS = [
  { title: "Persona", year: 1966, dir: "Bergman", rating: "9.8", img: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop" },
  { title: "Solaris", year: 1972, dir: "Tarkovsky", rating: "9.5", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop" },
  { title: "A Aventura", year: 1960, dir: "Antonioni", rating: "9.1", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop" },
  { title: "Mulholland Drive", year: 2001, dir: "Lynch", rating: "9.6", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop" },
  { title: "A Doce Vida", year: 1960, dir: "Fellini", rating: "9.3", img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=600&fit=crop" },
  { title: "Rashomon", year: 1950, dir: "Kurosawa", rating: "9.7", img: "https://images.unsplash.com/photo-1614285975990-7e78d9e86e4d?w=400&h=600&fit=crop" },
];

const WATCHLIST = [
  { title: "Au Hasard Balthazar", year: 1966, dir: "Robert Bresson", img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=200&h=300&fit=crop" },
  { title: "Viagem a Tóquio", year: 1953, dir: "Yasujirō Ozu", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=200&h=300&fit=crop" },
  { title: "O Espelho", year: 1975, dir: "Andrei Tarkovsky", img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=200&h=300&fit=crop" },
];

// =========================================================
// INIT
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  setupLogin();
  setupNav();
  setupNewPost();
  setupToggles();
  setupConversations();
  setupTabs();
  setupLikes();
  renderPosts();
});

// =========================================================
// UTILITIES
// =========================================================
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(pageId);
  if (page) page.classList.add('active');
}

function showToast(msg, icon = 'check_circle') {
  const toast = document.getElementById('toast');
  toast.innerHTML = `<span class="material-symbols-outlined">${icon}</span>${msg}`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// =========================================================
// LOGIN
// =========================================================
function setupLogin() {
  const form  = document.getElementById('login-form');
  const error = document.getElementById('login-error');
  const signupLink = document.getElementById('signup-link');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('#email').value.trim();
    const pass  = form.querySelector('#password').value;

    if (!email || !pass) {
      showLoginError('Preencha todos os campos.');
      return;
    }
    if (!email.includes('@')) {
      showLoginError('Email inválido.');
      return;
    }
    if (pass.length < 4) {
      showLoginError('Senha muito curta.');
      return;
    }

    // Simulate login
    error.classList.remove('visible');
    const btn = form.querySelector('.btn-primary');
    btn.textContent = 'Entrando...';
    btn.disabled = true;

    setTimeout(() => {
      const namePart = email.split('@')[0];
      state.user = { name: capitalise(namePart), email, avatar: `https://i.pravatar.cc/150?u=${email}` };
      initApp();
    }, 900);
  });

  signupLink.addEventListener('click', e => {
    e.preventDefault();
    const emailField = form.querySelector('#email');
    const passField  = form.querySelector('#password');
    if (!emailField.value) {
      showLoginError('Digite um email para criar sua conta.');
      emailField.focus();
      return;
    }
    if (!passField.value || passField.value.length < 4) {
      showLoginError('Crie uma senha com pelo menos 4 caracteres.');
      passField.focus();
      return;
    }
    const email = emailField.value.trim();
    state.user = { name: capitalise(email.split('@')[0]), email, avatar: `https://i.pravatar.cc/150?u=${email}` };
    initApp();
  });

  function showLoginError(msg) {
    error.textContent = msg;
    error.classList.add('visible');
  }
}

function capitalise(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/[._-]/g, ' ');
}

function initApp() {
  populateUserData();
  showPage('page-app');
  showView('feed');
  showToast('Bem-vindo ao DTF!', 'movie');
}

function populateUserData() {
  if (!state.user) return;
  document.querySelectorAll('[data-user-avatar]').forEach(el => {
    el.src = state.user.avatar;
    el.alt = state.user.name;
  });
  document.querySelectorAll('[data-user-name]').forEach(el => {
    el.textContent = state.user.name;
  });
  document.querySelectorAll('[data-user-handle]').forEach(el => {
    el.textContent = '@' + state.user.name.toLowerCase().replace(/\s+/g, '');
  });
  document.querySelectorAll('[data-user-email]').forEach(el => {
    el.textContent = state.user.email;
  });
}

// =========================================================
// NAVIGATION
// =========================================================
function setupNav() {
  // Sidebar links
  document.querySelectorAll('[data-view]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const view = link.dataset.view;
      showView(view);
    });
  });

  // Logout
  document.querySelectorAll('[data-action="logout"]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      logout();
    });
  });

  // Mobile hamburger / close
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const sidebar    = document.getElementById('sidebar');
  const overlay    = document.getElementById('sidebar-overlay');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('active');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  // FAB → open new post modal
  const fab = document.getElementById('fab');
  if (fab) fab.addEventListener('click', () => openModal('modal-new-post'));
}

function showView(name) {
  state.activeView = name;

  // Views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const view = document.getElementById(`view-${name}`);
  if (view) view.classList.add('active');

  // Sidebar nav items
  document.querySelectorAll('.nav-item').forEach(li => {
    li.classList.toggle('active', li.dataset.view === name);
  });

  // Bottom nav items
  document.querySelectorAll('.bottom-nav li').forEach(li => {
    li.classList.toggle('active', li.dataset.view === name);
  });

  // Close mobile sidebar
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('active');

  // If switching to feed, show FAB; else hide
  const fab = document.getElementById('fab');
  if (fab) fab.style.display = (name === 'feed' || name === 'conversations') ? 'flex' : 'none';
}

function logout() {
  state.user = null;
  showPage('page-login');
  document.getElementById('login-form').reset();
  const btn = document.querySelector('#login-form .btn-primary');
  if (btn) { btn.textContent = 'Continuar'; btn.disabled = false; }
  document.getElementById('login-error').classList.remove('visible');
  showToast('Até logo!', 'logout');
}

// =========================================================
// POSTS / FEED
// =========================================================
function renderPosts() {
  const container = document.getElementById('posts-container');
  if (!container) return;
  container.innerHTML = '';
  state.posts = [...DEMO_POSTS];
  state.posts.forEach(post => {
    container.appendChild(buildPostCard(post));
  });
}

function buildPostCard(post) {
  const card = document.createElement('article');
  card.className = 'post-card';
  card.dataset.postId = post.id;

  const likedClass = post.liked ? 'liked' : '';
  const likedFill  = post.liked ? 'icon-filled' : '';

  card.innerHTML = `
    <header class="post-header">
      <img class="post-avatar" src="${post.author.avatar}" alt="${post.author.name}">
      <div class="post-meta">
        <div class="post-author">${post.author.name}</div>
        <div class="post-time">${post.time}</div>
      </div>
      <button class="post-overflow" aria-label="Mais opções">
        <span class="material-symbols-outlined">more_horiz</span>
      </button>
    </header>

    <p class="post-body">${post.body}</p>

    <button class="post-film-tag">
      <span class="material-symbols-outlined" style="font-size:14px">local_movies</span>
      ${post.film}
    </button>

    <div class="post-chips">
      ${post.chips.map(c => `<span class="chip">${c}</span>`).join('')}
    </div>

    <footer class="post-actions">
      <button class="action-btn like-btn ${likedClass}" data-post-id="${post.id}">
        <span class="material-symbols-outlined ${likedFill}">favorite</span>
        <span class="like-count">${post.likes}</span>
      </button>
      <button class="action-btn comment-btn">
        <span class="material-symbols-outlined">chat_bubble</span>
        ${post.comments}
      </button>
      <button class="action-btn">
        <span class="material-symbols-outlined">bookmark_add</span>
      </button>
      <button class="action-btn" style="margin-left:auto">
        <span class="material-symbols-outlined">share</span>
      </button>
    </footer>
  `;

  // Like interaction
  card.querySelector('.like-btn').addEventListener('click', function () {
    const p = state.posts.find(x => x.id === post.id);
    if (!p) return;
    p.liked = !p.liked;
    p.likes += p.liked ? 1 : -1;
    this.classList.toggle('liked', p.liked);
    this.querySelector('.material-symbols-outlined').classList.toggle('icon-filled', p.liked);
    this.querySelector('.like-count').textContent = p.likes;
    if (p.liked) showToast('Curtiu!', 'favorite');
  });

  // Bookmark
  card.querySelector('.action-btn:nth-child(3)').addEventListener('click', () => {
    showToast('Adicionado à lista!', 'bookmark');
  });

  // Share
  card.querySelector('.action-btn:last-child').addEventListener('click', () => {
    showToast('Link copiado!', 'link');
  });

  return card;
}

// =========================================================
// NEW POST MODAL
// =========================================================
function setupNewPost() {
  // Open buttons
  document.querySelectorAll('[data-action="new-post"]').forEach(btn => {
    btn.addEventListener('click', () => openModal('modal-new-post'));
  });

  // Close
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(btn.dataset.modalClose);
    });
  });

  // Backdrop close
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) {
        backdrop.classList.remove('open');
      }
    });
  });

  // Submit
  const form = document.getElementById('new-post-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const textArea = form.querySelector('textarea');
      const filmInput = form.querySelector('input');
      const text = textArea.value.trim();
      if (!text) { showToast('Escreva algo antes de publicar.', 'warning'); return; }

      const newPost = {
        id: Date.now(),
        author: state.user
          ? { ...USERS[0], name: state.user.name, avatar: state.user.avatar }
          : USERS[0],
        time: 'agora mesmo',
        body: text,
        film: filmInput.value ? `🎬 ${filmInput.value}` : '🎬 Sem filme associado',
        chips: [],
        likes: 0,
        comments: 0,
        liked: false,
      };

      state.posts.unshift(newPost);
      const container = document.getElementById('posts-container');
      const card = buildPostCard(newPost);
      card.style.opacity = '0';
      card.style.transform = 'translateY(-12px)';
      container.prepend(card);
      requestAnimationFrame(() => {
        card.style.transition = 'opacity 0.4s, transform 0.4s';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });

      form.reset();
      closeModal('modal-new-post');
      showView('feed');
      showToast('Post publicado!', 'check_circle');
    });
  }
}

// =========================================================
// CONVERSATIONS
// =========================================================
function setupConversations() {
  const list = document.getElementById('conv-list');
  if (!list) return;

  CONVERSATIONS.forEach((conv, idx) => {
    const item = document.createElement('div');
    item.className = 'conv-item' + (idx === 0 ? ' active' : '');
    item.innerHTML = `
      <div class="conv-item__avatar">
        <img src="${conv.user.avatar}" alt="${conv.user.name}">
        ${conv.online ? '<div class="online-dot"></div>' : ''}
      </div>
      <div class="conv-item__info">
        <div class="conv-item__name">${conv.user.name}</div>
        <div class="conv-item__preview">${conv.preview}</div>
      </div>
      <div class="conv-item__time">${conv.time}</div>
      ${conv.unread ? `<div class="conv-item__badge">${conv.unread}</div>` : ''}
    `;
    item.addEventListener('click', () => {
      document.querySelectorAll('.conv-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      // Remove badge
      const badge = item.querySelector('.conv-item__badge');
      if (badge) badge.remove();
      loadChat(conv);
    });
    list.appendChild(item);
  });

  // Load first by default
  loadChat(CONVERSATIONS[0]);

  // Chat send
  const sendBtn  = document.getElementById('send-btn');
  const chatInput = document.getElementById('chat-input');
  if (sendBtn && chatInput) {
    function sendMessage() {
      const text = chatInput.value.trim();
      if (!text) return;
      appendMessage({ from: 0, text, time: nowTime() });
      chatInput.value = '';
      // Fake reply after 1.5s
      setTimeout(() => {
        const conv = CONVERSATIONS[state.activeConv];
        const replies = [
          'Concordo completamente!',
          'Nunca pensei por essa perspectiva…',
          'Que cena incrível essa que você citou.',
          'Você precisa ver também Andrei Rublev.',
          'Boa análise! Vou reler isso depois.',
        ];
        appendMessage({
          from: conv.user.id,
          text: replies[Math.floor(Math.random() * replies.length)],
          time: nowTime(),
          avatar: conv.user.avatar,
        });
      }, 1500);
    }
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
  }
}

function loadChat(conv) {
  state.activeConv = conv.id;
  const header = document.getElementById('chat-header');
  const msgs   = document.getElementById('chat-messages');
  if (!header || !msgs) return;

  header.innerHTML = `
    <img src="${conv.user.avatar}" alt="${conv.user.name}">
    <div>
      <div class="chat-header__name">${conv.user.name}</div>
      <div class="chat-header__status">${conv.online ? '● Online agora' : 'Offline'}</div>
    </div>
  `;

  msgs.innerHTML = '';
  conv.messages.forEach(msg => appendMessage({ ...msg, avatar: conv.user.avatar }, false));
  scrollChat();
}

function appendMessage(msg, scroll = true) {
  const msgs = document.getElementById('chat-messages');
  if (!msgs) return;
  const isSelf = msg.from === 0;
  const div = document.createElement('div');
  div.className = `msg${isSelf ? ' sent' : ''}`;
  div.innerHTML = `
    ${!isSelf ? `<img class="msg__avatar" src="${msg.avatar}" alt="avatar">` : ''}
    <div class="msg__bubble">${escapeHtml(msg.text)}</div>
  `;
  msgs.appendChild(div);
  if (scroll) scrollChat();
}

function scrollChat() {
  const msgs = document.getElementById('chat-messages');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
}

function nowTime() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// =========================================================
// RECOMMENDATIONS
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  renderFilmCards();
  renderWatchlist();
});

function renderFilmCards() {
  const grid = document.getElementById('films-grid');
  if (!grid) return;
  FILMS.forEach(film => {
    const card = document.createElement('div');
    card.className = 'film-card';
    card.innerHTML = `
      <img class="film-card__poster" src="${film.img}" alt="${film.title}" loading="lazy">
      <div class="film-card__overlay"></div>
      <div class="film-card__info">
        <div class="film-card__title">${film.title}</div>
        <div class="film-card__year">${film.dir} · ${film.year}</div>
        <div class="film-card__rating">
          <span class="material-symbols-outlined icon-filled" style="font-size:14px;color:var(--primary)">star</span>
          ${film.rating}
        </div>
      </div>
    `;
    card.addEventListener('click', () => showToast(`Adicionado: ${film.title}`, 'bookmark_add'));
    grid.appendChild(card);
  });
}

function renderWatchlist() {
  const list = document.getElementById('watchlist-list');
  if (!list) return;
  let watchlist = [...WATCHLIST];

  function render() {
    list.innerHTML = '';
    watchlist.forEach((film, idx) => {
      const item = document.createElement('div');
      item.className = 'watchlist-item';
      item.innerHTML = `
        <img class="watchlist-thumb" src="${film.img}" alt="${film.title}" loading="lazy">
        <div class="watchlist-info">
          <div class="watchlist-title">${film.title}</div>
          <div class="watchlist-meta">${film.dir} · ${film.year}</div>
        </div>
        <button class="watchlist-remove" data-idx="${idx}" aria-label="Remover">
          <span class="material-symbols-outlined">close</span>
        </button>
      `;
      item.querySelector('.watchlist-remove').addEventListener('click', e => {
        e.stopPropagation();
        watchlist.splice(idx, 1);
        render();
        showToast('Removido da lista.', 'remove_circle');
      });
      list.appendChild(item);
    });
    if (watchlist.length === 0) {
      list.innerHTML = '<p style="color:var(--text-muted);font-size:14px;padding:16px 0">Sua lista está vazia.</p>';
    }
  }
  render();
}

// =========================================================
// PROFILE TABS
// =========================================================
function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-tab-group]');
      const targetId = btn.dataset.tab;

      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      group.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      const target = group.querySelector(`[data-tab-content="${targetId}"]`);
      if (target) target.classList.add('active');
    });
  });
}

// =========================================================
// SETTINGS TOGGLES
// =========================================================
function setupToggles() {
  document.querySelectorAll('.toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('on');
    });
  });
}

// =========================================================
// SEARCH BUTTON
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-action="search"]').forEach(btn => {
    btn.addEventListener('click', () => showToast('Busca em breve!', 'search'));
  });
  document.querySelectorAll('[data-action="notifications"]').forEach(btn => {
    btn.addEventListener('click', () => showToast('Você está em dia!', 'notifications'));
  });
});
