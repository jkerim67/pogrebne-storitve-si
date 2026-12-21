const translations = {
  en: {
    appName: 'Funeral Services Slovenia', login: 'Login', dashboard: 'Dashboard',
    logout: 'Logout', services: 'Services', map: 'Location search', search: 'Search',
    signedIn: 'Signed in', role: 'role', welcome: 'Professional and compassionate support',
    sessionExpired: 'Session expired.'
  },
  sl: {
    appName: 'Pogrebne storitve Slovenija', login: 'Prijava', dashboard: 'Nadzorna plošča',
    logout: 'Odjava', services: 'Storitve', map: 'Iskanje lokacij', search: 'Išči',
    signedIn: 'Prijavljen/a', role: 'vloga', welcome: 'Profesionalna in sočutna podpora',
    sessionExpired: 'Seja je potekla.'
  },
  bs: {
    appName: 'Pogrebne usluge Slovenija', login: 'Prijava', dashboard: 'Kontrolna ploča',
    logout: 'Odjava', services: 'Usluge', map: 'Pretraga lokacija', search: 'Traži',
    signedIn: 'Prijavljen/a', role: 'uloga', welcome: 'Profesionalna i suosjećajna podrška',
    sessionExpired: 'Sesija je istekla.'
  }
};

let language = localStorage.getItem('ps_language') || 'en';
const tokenKey = 'ps_token';

function applyTranslations() {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = translations[language][element.dataset.i18n] || element.dataset.i18n;
  });
  document.querySelectorAll('.language-button').forEach(button =>
    button.classList.toggle('active', button.dataset.language === language));
}

document.querySelectorAll('.language-button').forEach(button => button.addEventListener('click', () => {
  language = button.dataset.language;
  localSelectorLanguage(language);
  applyTranslations();
}));

function localSelectorLanguage(value) {
  localStorage.setItem('ps_language', value);
  if (document.querySelector('#role-info') && !document.querySelector('#app-view').classList.contains('d-none')) {
    showRoleInfo();
  }
}

const api = async (path, options = {}) => {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = localStorage.getItem(tokenKey);
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(path, { ...options, headers });
  if (response.status === 401) {
    localStorage.removeItem(tokenKey);
    location.reload();
    throw new Error(translations[language].sessionExpired);
  }
  if (!response.ok) throw new Error(await response.text());
  return response.json();
};

document.querySelector('#login-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = new FormData(event.target);
  try {
    const data = await api('/api/auth/login', { method: 'POST', body: JSON.stringify(Object.fromEntries(form)) });
    localStorage.setItem(tokenKey, data.token);
    localStorage.setItem('ps_role', data.role);
    showApp(data);
  } catch (error) {
    document.querySelector('#login-error').textContent = error.message;
  }
});

function showRoleInfo(user) {
  const current = user || { name: '', role: localStorage.getItem('ps_role') };
  const t = translations[language];
  document.querySelector('#role-info').textContent =
    `${t.signedIn}: ${current.name || ''} (${t.role}: ${current.role || localStorage.getItem('ps_role')})`;
}

function showApp(user) {
  document.querySelector('#login-view').classList.add('d-none');
  document.querySelector('#app-view').classList.remove('d-none');
  showRoleInfo(user);
  loadServices();
  searchMap();
}

async function loadServices() {
  try {
    const rows = await api('/api/services');
    document.querySelector('#services').innerHTML = rows.map(row => `
      <article class="service-row d-flex justify-content-between align-items-center">
        <div><strong>${escapeHtml(row.name)}</strong><div class="small text-muted">${escapeHtml(row.description || '')}</div></div>
        <span class="badge rounded-pill text-bg-light">${escapeHtml(String(row.price))} €</span>
      </article>`).join('');
  } catch (error) {
    document.querySelector('#services').textContent = error.message;
  }
}

async function searchMap() {
  const query = document.querySelector('#map-q').value;
  try {
    const rows = await api('/api/external/locations?q=' + encodeURIComponent(query));
    document.querySelector('#map-results').innerHTML = rows.map(row =>
      `<div class="location-row">${escapeHtml(row.display_name)}</div>`).join('');
  } catch (error) {
    document.querySelector('#map-results').textContent = error.message;
  }
}

function escapeHtml(value) {
  const element = document.createElement('div');
  element.textContent = value;
  return element.innerHTML;
}

document.querySelector('#map-search').addEventListener('click', searchMap);
document.querySelector('#logout').addEventListener('click', () => { localStorage.removeItem(tokenKey); location.reload(); });
applyTranslations();
if (localStorage.getItem(tokenKey)) showApp({ role: localStorage.getItem('ps_role') });
