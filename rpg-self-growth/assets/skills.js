
function renderSkills(list) {
  const wrap = document.getElementById('skillList');
  wrap.innerHTML = '';
  list.forEach((sk, idx) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <h3>${sk.name}</h3>
        ${sk.isDefault ? '<span class="badge">Mặc định</span>' : ''}
      </div>
      <div class="progress" style="margin:10px 0 8px;"><div style="width:${UI.fmtPercent(sk.proficiency)}"></div></div>
      <small class="subtle">Thành thục: <strong>${sk.proficiency}</strong>/100</small>
    `;
    wrap.appendChild(card);
  });
}

function openManage() {
  document.getElementById('manageModalBackdrop').classList.add('open');
  renderSkillTable();
}
function closeManage() {
  document.getElementById('manageModalBackdrop').classList.remove('open');
}

function renderSkillTable() {
  const uname = StorageAPI.getCurrentUser();
  const user = StorageAPI.getUsers()[uname];
  const tbody = document.getElementById('skillTableBody');
  tbody.innerHTML = '';
  user.skills.forEach((sk, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${sk.name}</td>
      <td>${sk.proficiency}</td>
      <td>${sk.isDefault ? '<span class="subtle">Không thể xóa</span>' : `<button data-i="${i}" class="danger">Xóa</button>`}</td>
    `;
    tbody.appendChild(tr);
  });
  // bind deletes
  tbody.querySelectorAll('button.danger').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      const idx = parseInt(e.target.getAttribute('data-i'), 10);
      const u = StorageAPI.getUsers()[uname];
      u.skills.splice(idx,1);
      StorageAPI.saveUser(u);
      renderSkillTable();
      renderSkills(u.skills);
    });
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  const uname = UI.requireAuth();
  if (!uname) return;
  UI.renderNavbar('skills');
  const user = StorageAPI.getUsers()[uname];

  renderSkills(user.skills);

  document.getElementById('manageBtn').addEventListener('click', openManage);
  document.getElementById('closeManage').addEventListener('click', closeManage);

  document.getElementById('addSkillForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = e.target.name.value.trim();
    if (!name) { alert('Nhập tên kỹ năng'); return; }
    const u = StorageAPI.getUsers()[uname];
    if (u.skills.find(s=>s.name.toLowerCase()===name.toLowerCase())) {
      alert('Kỹ năng đã tồn tại.');
      return;
    }
    u.skills.push({ name, key: null, proficiency: 0, isDefault:false });
    StorageAPI.saveUser(u);
    e.target.reset();
    renderSkillTable();
    renderSkills(u.skills);
  });
});
