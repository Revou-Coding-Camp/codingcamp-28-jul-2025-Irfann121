document.addEventListener('DOMContentLoaded', function() {
  // Update waktu sekarang
  function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const timeEl = document.getElementById('currentTime');
    if (timeEl) timeEl.textContent = timeString;
  }
  updateTime();
  setInterval(updateTime, 1000);

  // Form submit
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      document.getElementById('displayName').textContent = document.getElementById('name').value;
      document.getElementById('displayBirth').textContent = document.getElementById('birthdate').value;
      const gender = form.querySelector('input[name="gender"]:checked');
      document.getElementById('displayGender').textContent = gender ? gender.value : '-';
      document.getElementById('displayMessage').textContent = document.getElementById('messageInput').value;
    });
  }

  // Welcome text animasi warna
  const welcomeText = document.getElementById('welcome-text');
  if (welcomeText) {
    let colors = ['#2563eb', '#16a34a', '#f59e42', '#e11d48'];
    let i = 0;
    setInterval(() => {
      welcomeText.style.color = colors[i % colors.length];
      i++;
    }, 1000);
  }
});