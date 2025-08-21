
function renderQuestTable() {
  const uname = StorageAPI.getCurrentUser();
  const user = StorageAPI.getUsers()[uname];
  const tbody = document.getElementById('questBody');
  tbody.innerHTML='';
  user.quests.forEach((q, i) => {
    const tr = document.createElement('tr');
    const typeBadge = q.type==='stat' ? '<span class="badge">Chỉ số</span>' : '<span class="badge">Kỹ năng</span>';
    const deltas = q.type==='stat'
      ? Object.entries(q.statDeltas).filter(([k,v])=>v).map(([k,v])=>`${k}: +${v}`).join(', ')
      : q.skillDeltas.map(sd=>`${sd.name}: +${sd.delta}`).join(', ');
    tr.innerHTML = `
      <td>${q.name}<br><small class="subtle">${q.desc||''}</small></td>
      <td>${typeBadge}</td>
      <td>${deltas || '-'}</td>
      <td>${q.completed ? '✅' : '⏳'}</td>
      <td>
        ${q.completed ? '' : `<button data-i="${i}" class="">Hoàn thành</button>`}
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('button[data-i]').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      const idx = parseInt(e.target.getAttribute('data-i'),10);
      completeQuest(idx);
    });
  });
}

function completeQuest(idx) {
  StorageAPI.withUser((u)=>{
    const q = u.quests[idx];
    if (!q || q.completed) return;
    if (q.type==='stat') {
      for (const k of Object.keys(u.stats)) {
        const v = parseInt(q.statDeltas[k]||0, 10);
        if (!isNaN(v)) u.stats[k] = (u.stats[k]||0) + v;
      }
    } else {
      q.skillDeltas.forEach(sd => {
        const skill = u.skills.find(s=>s.name===sd.name);
        if (skill) {
          skill.proficiency = Math.max(0, Math.min(100, (skill.proficiency||0) + (parseInt(sd.delta,10)||0)));
        }
      });
    }
    q.completed = true;
  });
  renderQuestTable();
}

document.addEventListener('DOMContentLoaded', ()=>{
  const uname = UI.requireAuth();
  if (!uname) return;
  UI.renderNavbar('progress');

  const typeSel = document.getElementById('questType');
  const statBox = document.getElementById('statFields');
  const skillBox = document.getElementById('skillFields');

  typeSel.addEventListener('change', ()=>{
    statBox.classList.toggle('hidden', typeSel.value!=='stat');
    skillBox.classList.toggle('hidden', typeSel.value!=='skill');
  });

  const user = StorageAPI.getUsers()[uname];
  // Populate skill picker
  const skillWrap = document.getElementById('skillDeltaWrap');
  skillWrap.innerHTML='';
  user.skills.forEach(sk => {
    const row = document.createElement('div');
    row.className='row';
    row.innerHTML = `
      <div class="input" style="display:flex; align-items:center; gap:8px; background:transparent; border:none; padding:0;">
        <label style="min-width:120px;">${sk.name}</label>
        <input type="number" class="input skill-delta" data-name="${sk.name}" placeholder="+điểm (0-100)" min="0" max="100" />
      </div>
    `;
    skillWrap.appendChild(row);
  });

  document.getElementById('questForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = e.target.name.value.trim();
    const desc = e.target.desc.value.trim();
    const type = e.target.type.value;

    if (!name) { alert('Nhập tên nhiệm vụ.'); return; }

    const quest = {
      id: StorageAPI.id(),
      name, desc, type, completed:false, createdAt: Date.now()
    };

    if (type==='stat') {
      quest.statDeltas = {
        health: parseInt(document.getElementById('delta_health').value||'0',10)||0,
        intelligence: parseInt(document.getElementById('delta_intelligence').value||'0',10)||0,
        wisdom: parseInt(document.getElementById('delta_wisdom').value||'0',10)||0,
        spirit: parseInt(document.getElementById('delta_spirit').value||'0',10)||0,
      };
    } else {
      quest.skillDeltas = [];
      document.querySelectorAll('.skill-delta').forEach(inp => {
        const delta = parseInt(inp.value||'0',10)||0;
        if (delta>0) {
          quest.skillDeltas.push({ name: inp.getAttribute('data-name'), delta });
        }
      });
    }

    StorageAPI.withUser(u => { u.quests.push(quest); });
    e.target.reset();
    renderQuestTable();
  });

  renderQuestTable();
});
