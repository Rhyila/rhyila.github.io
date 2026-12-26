(() => {
  const box = document.querySelector('[data-welcome]');
  const line = box?.querySelector('[data-line]');
  const button = box?.querySelector('[data-next]');
  if (!line || !button || box.dataset.bound) return;
  const script = [
    ['Welcome. What caught your eye first?', 'Ask about the systems'],
    ['Try switching off JavaScript. Everything you came to read will still be here.', 'Ask about the stories'],
    ['I like a story that changes its mind in the last sentence.', 'Start again']
  ];
  let index = 0;
  function draw() {
    [line.textContent, button.textContent] = script[index];
  }
  button.addEventListener('click', () => {
    index = (index + 1) % script.length;
    draw();
  });
  draw();
  box.dataset.bound = 'true';
  box.hidden = false;
})();
