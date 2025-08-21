
// Simple wrapper around localStorage with namespacing, schema & helpers
const NS = 'rpgsg_v1';

const DEFAULT_STATS = { health: 0, intelligence: 0, wisdom: 0, spirit: 0 };
const DEFAULT_SKILLS = [
  { name: 'Sức khỏe', key: 'health', proficiency: 0, isDefault: true },
  { name: 'Trí tuệ', key: 'intelligence', proficiency: 0, isDefault: true },
  { name: 'Trí khôn', key: 'wisdom', proficiency: 0, isDefault: true },
  { name: 'Tinh thần', key: 'spirit', proficiency: 0, isDefault: true },
];

function _load(key, fallback) {
  try {
    const raw = localStorage.getItem(`${NS}:${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch(e) {
    console.warn('storage load error', key, e);
    return fallback;
  }
}
function _save(key, val) {
  localStorage.setItem(`${NS}:${key}`, JSON.stringify(val));
}

function getUsers() { return _load('users', {}); }
function setUsers(users) { _save('users', users); }
function getCurrentUser() { return _load('current_user', null); }
function setCurrentUser(username) { _save('current_user', username); }

function ensureUser(username) {
  const users = getUsers();
  if (!users[username]) {
    users[username] = {
      username,
      password: '',      // Plain for demo only
      avatar: '',        // dataURL
      stats: { ...DEFAULT_STATS },
      skills: JSON.parse(JSON.stringify(DEFAULT_SKILLS)),
      quests: [],        // list of quests
      createdAt: Date.now(),
    };
    setUsers(users);
  }
  return users[username];
}

function saveUser(user) {
  const users = getUsers();
  users[user.username] = user;
  setUsers(users);
}

function withUser(fn) {
  const uname = getCurrentUser();
  if (!uname) return null;
  const users = getUsers();
  const u = users[uname];
  if (!u) return null;
  const res = fn(u);
  // In case user object changed in place
  saveUser(u);
  return res;
}

function logout() { setCurrentUser(null); }

function id() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

window.StorageAPI = {
  DEFAULT_STATS, DEFAULT_SKILLS, getUsers, setUsers, getCurrentUser, setCurrentUser,
  ensureUser, saveUser, withUser, logout, id
};
