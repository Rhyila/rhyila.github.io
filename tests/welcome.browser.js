// Before integration, add <script defer src="welcome.js"></script> in a temporary copy of index.html.
// Run in the browser console on a local preview with welcome.js loaded.
// Activate the button three times with the same input. Reload and repeat
// with click, touch, Enter and Space. Reload from step two to check reset.
(async () => {
  const steps = [
    ['Welcome. What caught your eye first?', 'Ask about the systems'],
    ['Try switching off JavaScript. Everything you came to read will still be here.', 'Ask about the stories'],
    ['I like a story that changes its mind in the last sentence.', 'Start again'],
  ];
  const welcome = document.querySelector('[data-welcome]');
  const line = welcome.querySelector('[data-line][role="status"]');
  const next = welcome.querySelector('button[type="button"][data-next]');

  function check(condition, message) {
    if (!condition) throw new Error(message);
  }

  function checkStep(index) {
    check(welcome.getClientRects().length, 'Welcome must be visible');
    check(line.textContent === steps[index][0], 'Wrong status at step ' + (index + 1));
    check(next.textContent === steps[index][1], 'Wrong label at step ' + (index + 1));
  }

  checkStep(0);
  let changes = 0;
  const observer = new MutationObserver(records => changes += records.length);
  observer.observe(line, { childList: true, characterData: true, subtree: true });

  try {
    for (const index of [1, 2, 0]) {
      console.log('Activate the welcome button');
      const event = await new Promise(resolve => next.addEventListener('click', resolve, { once: true }));
      await new Promise(requestAnimationFrame);
      checkStep(index);
      check(changes === 1, 'Expected one status mutation, got ' + changes);
      changes = 0;
      if (event.detail === 0) check(document.activeElement === next, 'Lost keyboard focus');

      if (index === 1) {
        // Repeat setup mid-cycle to catch duplicate listeners and resets.
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'welcome.js';
          script.onload = resolve;
          script.onerror = reject;
          document.head.append(script);
        });
        checkStep(index);
        check(changes === 0, 'Setup rewrote the status');
      }
    }
    console.log('Welcome cycle passed');
  } finally {
    observer.disconnect();
  }
})();

// Fallback checks on the local preview:
// 1. Block welcome.js in DevTools and reload. Repeat with JavaScript disabled.
// 2. In disposable copies omit each data attribute in turn, with scripts enabled.
// In each case verify no uncaught errors, no visible welcome button, and a
// working route through Explore my work and Contact to the GitHub profile.
