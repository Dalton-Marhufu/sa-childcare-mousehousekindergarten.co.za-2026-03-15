const btn = document.getElementById('tourBtn');
const msg = document.getElementById('tourMessage');

if (btn && msg) {
  btn.addEventListener('click', () => {
    msg.textContent = 'Nice. In the live site this would open a short enquiry form or WhatsApp booking flow for parents.';
  });
}
