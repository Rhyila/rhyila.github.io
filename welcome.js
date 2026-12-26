(() => {
  const welcome = document.querySelector('[data-welcome]');
  if (!welcome || !welcome.hidden) return;

  const line = welcome.querySelector('[data-line]');
  const next = welcome.querySelector('[data-next]');
  if (!line || !next) return;

  const steps = [
    ['Welcome. What caught your eye first?', 'Ask about the systems'],
    ['Try switching off JavaScript. Everything you came to read will still be here.', 'Ask about the stories'],
    ['I like a story that changes its mind in the last sentence.', 'Start again'],
  ];

  let index = 0;
  function render() {
    const [message, label] = steps[index];
    line.textContent = message;
    next.textContent = label;
  }

  next.addEventListener('click', () => {
    index = (index + 1) % steps.length;
    render();
  });
  render();
  welcome.hidden = false;
})();
