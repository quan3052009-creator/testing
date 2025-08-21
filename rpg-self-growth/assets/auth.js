
function initAuth() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = e.target.username.value.trim();
    const password = e.target.password.value;
    const users = StorageAPI.getUsers();
    const u = users[username];
    if (!u || u.password !== password) {
      alert('Sai tài khoản hoặc mật khẩu.');
      return;
    }
    StorageAPI.setCurrentUser(username);
    window.location.href = 'stats.html';
  });

  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = e.target.username.value.trim();
    const password = e.target.password.value;
    if (!username || !password) { alert('Vui lòng nhập đầy đủ.'); return; }
    const users = StorageAPI.getUsers();
    if (users[username]) { alert('Tên tài khoản đã tồn tại.'); return; }
    const u = StorageAPI.ensureUser(username);
    u.password = password;
    StorageAPI.saveUser(u);
    StorageAPI.setCurrentUser(username);
    window.location.href = 'stats.html';
  });
}

document.addEventListener('DOMContentLoaded', initAuth);
