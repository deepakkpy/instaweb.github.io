// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Contact form (Web3Forms)
const form = document.getElementById('form');
const statusEl = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const data = await res.json();
    if (data.success) {
      statusEl.textContent = 'Thanks! We will contact you within 24 hours.';
      form.reset();
    } else {
      statusEl.textContent = 'Something went wrong. Please use WhatsApp instead.';
    }
  } catch {
    statusEl.textContent = 'Network error. Please use WhatsApp instead.';
  }
});
