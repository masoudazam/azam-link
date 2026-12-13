const share = document.getElementById('share');
const feedback = document.getElementById('feedback');
share.addEventListener('click', async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: 'Azam Technologies', url: location.href });
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(location.href);
      feedback.textContent = 'Link copied!';
    } else {
      feedback.textContent = 'Copy the address from your browser.';
    }
  } catch (error) {
    if (error.name !== 'AbortError') feedback.textContent = 'Copy the address from your browser.';
  }
});
