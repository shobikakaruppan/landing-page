const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiryForm').addEventListener('submit', function (event) {
  event.preventDefault();
  if (!this.reportValidity()) return;
  const data = new FormData(this);
  const subject = encodeURIComponent('New Website Enquiry - CS Info Tech');
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email') || 'Not provided'}\nInterested in: ${data.get('interest')}\nRequirements: ${data.get('message') || 'Not provided'}`
  );
  // Opens the visitor's email app. For direct lead capture, connect Formspree,
  // Netlify Forms, a CRM endpoint, or your own backend before publishing.
  window.location.href = `mailto:info@csinfotech.com?subject=${subject}&body=${body}`;
});
