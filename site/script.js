document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('time').textContent = new Date().toLocaleString();
document.getElementById('status').textContent =
  '✅ Site is live and served over ' + location.protocol.replace(':','').toUpperCase() + ' from ' + location.hostname;
document.getElementById('themeBtn').addEventListener('click', () => document.body.classList.toggle('dark'));
