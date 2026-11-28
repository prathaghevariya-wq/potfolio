const menuButton = document.querySelector('.menu');
const links = document.querySelector('.links');
menuButton.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Reveal sections as they enter the viewport.
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('show');
    observer.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Small typing animation for the hero headline.
const typed = document.querySelector('.typed');
const roles = ['BCA Final-Year Student', 'Aspiring Web Developer', 'Creative Problem Solver'];
let roleIndex = 0, charIndex = roles[0].length, deleting = false;
function typeRole() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typed.textContent = current.slice(0, charIndex);
    if (charIndex >= current.length) { deleting = true; setTimeout(typeRole, 1500); return; }
  } else {
    charIndex--;
    typed.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeRole, deleting ? 42 : 75);
}
setTimeout(typeRole, 1600);

// Project category filters.
const filters = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const selected = button.dataset.filter;
  projectCards.forEach(card => {
    const categories = card.dataset.category.split(' ');
    card.hidden = selected !== 'all' && !categories.includes(selected);
  });
}));

// Contact form prepares a message in the visitor's default email application.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const message = document.getElementById('senderMessage').value.trim();
  const subject = encodeURIComponent('Portfolio enquiry from ' + name);
  const body = encodeURIComponent('Name: ' + name + '\\nEmail: ' + email + '\\n\\n' + message);
  window.location.href = 'mailto:prathaghevariya@gmail.com?subject=' + subject + '&body=' + body;
});

// Scroll progress and back-to-top control.
const progress = document.querySelector('.scroll-progress');
const backTop = document.querySelector('.back-top');
function updateScrollUI() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  backTop.classList.toggle('visible', window.scrollY > 500);
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.getElementById('year').textContent = new Date().getFullYear();

// Profile links are intentionally placeholders until real URLs are supplied.
document.querySelectorAll('.profile-link').forEach(link => link.addEventListener('click', event => {
  if (link.getAttribute('href') === '#') {
    event.preventDefault();
    alert('Add your real ' + link.dataset.profile + ' profile URL in index.html.');
  }
}));
