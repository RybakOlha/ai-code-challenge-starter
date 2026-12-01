function startLogic() {
  state.phase = 'logic';
  const first = 1 + Math.floor(Math.random() * 8);
  const step = 2 + Math.floor(Math.random() * 5);
  state.answer = first + 3 * step;
  $('question').textContent = `${first}, ${first + step}, ${first + 2 * step}, ?`;
  const options = [state.answer - 2, state.answer - 1, state.answer, state.answer + 2];
  for (let i = options.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  $('answers').replaceChildren(...options.map((value) => {
    const button = document.createElement('button');
    button.textContent = value;
    button.addEventListener('click', () => {
      if (!isPlaying() || state.level !== 2) return;
      if (value === state.answer) advance();
      else mistake();
    });
    return button;
  }));
}
