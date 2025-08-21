
document.addEventListener('DOMContentLoaded', () => {
  const uname = UI.requireAuth();
  if (!uname) return;
  UI.renderNavbar('stats');

  const user = StorageAPI.getUsers()[uname];

  // Render current stats
  const fields = ['health','intelligence','wisdom','spirit'];
  for (const key of fields) {
    const input = UI.qs(`#stat_${key}`);
    if (input) input.value = user.stats[key] ?? 0;
  }

  // Avatar upload
  const avatarInput = document.getElementById('avatarInput');
  const avatarPreview = document.getElementById('avatarPreview');
  if (user.avatar) avatarPreview.src = user.avatar;
  avatarInput.addEventListener('change', async (e)=>{
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024*1024) {
      alert('Ảnh quá lớn. Vui lòng chọn ảnh < 1MB.');
      return;
    }
    const dataURL = await UI.readFileAsDataURL(file);
    user.avatar = dataURL;
    StorageAPI.saveUser(user);
    avatarPreview.src = dataURL;
  });

  // Save stats
  document.getElementById('saveStats').addEventListener('click', ()=>{
    for (const key of fields) {
      const v = parseInt(UI.qs(`#stat_${key}`).value || '0', 10);
      user.stats[key] = isNaN(v) ? 0 : v;
    }
    StorageAPI.saveUser(user);
    const msg = UI.qs('#saveMsg');
    msg.textContent = 'Đã lưu!';
    setTimeout(()=> msg.textContent='', 1200);
  });
});
