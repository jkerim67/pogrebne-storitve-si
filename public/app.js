const tokenKey = 'ps_token';
const roleKey = 'ps_role';
const api = async (path, options = {}) => {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = localStorage.getItem(tokenKey);
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(path, { ...options, headers });
  if (response.status === 401) { localStorage.clear(); location.reload(); throw new Error('Seja je potekla.'); }
  if (!response.ok) throw new Error(await response.text());
  return response.json();
};

document.querySelector('#login-form').addEventListener('submit', async (event) => {
  event.preventEventDefault?.();
  event.preventDefault();
  const form = new FormData(event.target);
  try {
    const data = await api('/api/auth/login', { method: 'POST', body: JSON.stringify(Object.fromEntries(form)) });
    localStorage.setItem(tokenKey, data.token);
    localStorage.setItem(roleKey, data.role);
    showApp(data);
  } catch (error) {
    document.querySelector('#login-error').textContent = error.message;
  }
});

function showApp(user) {
  document.querySelector('#login-view').classList.add('d-none');
  document.querySelector('#app-view').classList.remove('d-none');
  document.querySelector('#role-info').textContent = `Prijavljen/a: ${user.name || ''} (${user.role || localStorage.getItem(roleKey)})`;
  loadServices();
  searchMap();
}

async function loadServices() {
  try {
    const rows = await api('/api/services');
    document.querySelector('#services').innerHTML = rows.map(r => `<div class="border-bottom py-2"><strong>${r.name}</strong> — ${r.price} €</div>`).join('');
  } catch (error) {
    document.querySelector('#services').textContent = error.message;
  }
}

async function searchMap() {
  const q = document.querySelector('#map-q').value;
  try {
    const rows = await api('/api/external/locations?q=' + encodeURIComponent(q));
    document.querySelector('#map-results').innerHTML = rows.map(r => `<div class="small border-bottom py-1">${r.display_name}</div>`).join('');
  } catch (error) {
    document.querySelector('#map-results').textContent = error.message;
  }
}

document.querySelector('#map-search').addEventListener('click', searchMap);
document.querySelector('#logout').addEventListener('click', () => { localStorage.clear(); location.reload(); });
if (localStorage.getItem(tokenKey)) showApp({ role: localStorage.getItem(roleKey) });
