
function qs(sel, el=document) { return el.querySelector(sel); }
function qsa(sel, el=document) { return [...el.querySelectorAll(sel)]; }
function fmtPercent(n) { n = Math.max(0, Math.min(100, n)); return `${n}%`; }

function requireAuth() {
  const uname = StorageAPI.getCurrentUser();
  if (!uname) {
    window.location.href = 'index.html';
    return null;
  }
  return uname;
}

function renderNavbar(active) {
  const uname = StorageAPI.getCurrentUser();
  const user = uname ? StorageAPI.getUsers()[uname] : null;
  const avatar = user?.avatar || 'assets/default-avatar.png';

  const nav = document.createElement('div');
  nav.className = 'nav';
  nav.innerHTML = `
    <div class="brand">
      <div class="logo"></div>
      <span>RPG Self-Growth</span>
      <span class="badge">Local</span>
    </div>
    <div class="links">
      <a href="stats.html" class="${active==='stats'?'active':''}">Stats</a>
      <a href="skills.html" class="${active==='skills'?'active':''}">Skills</a>
      <a href="progress.html" class="${active==='progress'?'active':''}">Progress</a>
    </div>
    <div class="right">
      <img src="${avatar}" class="avatar" alt="avatar" />
      <span>${uname || ''}</span>
      ${uname ? '<button id="logoutBtn" class="ghost">Đăng xuất</button>' : ''}
    </div>
  `;
  document.body.prepend(nav);
  if (uname) {
    qs('#logoutBtn').addEventListener('click', () => {
      StorageAPI.logout();
      window.location.href = 'index.html';
    });
  }
}

async function readFileAsDataURL(file) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = rej;
    fr.readAsDataURL(file);
  });
}

window.UI = { qs, qsa, fmtPercent, requireAuth, renderNavbar, readFileAsDataURL };
