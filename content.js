// Disable copy, paste, cut, context menu
['copy', 'cut', 'contextmenu'].forEach(eventType => {
  document.addEventListener(eventType, e => {
    e.preventDefault();
    alert(`${eventType} is disabled on this page.`);
  });
});

// Block Ctrl/Meta keyboard shortcuts
document.addEventListener('keydown', function (e) {
  if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a'].includes(e.key.toLowerCase())) {
    e.preventDefault();
    alert("Keyboard shortcuts are disabled.");
  }
});

// Disable text selection globally
const style = document.createElement('style');
style.textContent = `
  * {
    user-select: none !important;
    -webkit-user-select: none !important;
  }
`;
document.head.appendChild(style);

// Obscure all message text visually
const hideTextCSS = document.createElement('style');
hideTextCSS.textContent = `
  .hide-text {
    color: transparent !important;
    text-shadow: 0 0 8px rgba(0,0,0,0.5) !important;
  }
`;
document.head.appendChild(hideTextCSS);

// Apply hiding class to messages
function hideChatText() {
  const selectors = [
    '[data-message-author-role="assistant"]',
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.classList.add('hide-text');
    });
  });
}
hideChatText();
const observer = new MutationObserver(hideChatText);
observer.observe(document.body, { childList: true, subtree: true });

// Remove copy buttons from code blocks
function removeCopyButtons() {
  document.querySelectorAll('button').forEach(btn => {
    const label = btn.getAttribute('aria-label')?.toLowerCase();
    if (label?.includes('copy') || btn.innerText.toLowerCase().includes('copy')) {
      btn.remove();
    }
  });
}
removeCopyButtons();
const copyObserver = new MutationObserver(removeCopyButtons);
copyObserver.observe(document.body, { childList: true, subtree: true });
