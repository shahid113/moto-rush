const slides = document.querySelectorAll('.slides figure');
let current = 0;
document.querySelectorAll('.controls button').forEach((button, index) => {
  button.addEventListener('click', () => {
    slides[current].hidden = true;
    current = (current + (index ? 1 : -1) + slides.length) % slides.length;
    slides[current].hidden = false;
  });
});

document.querySelector('#copy')?.addEventListener('click', async () => {
  const email = document.querySelector('.email a');
  const status = document.querySelector('[role="status"]');
  try {
    await navigator.clipboard.writeText(email.textContent);
    status.textContent = 'Email address copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Address selected. Use your device’s Copy command.';
  }
});
