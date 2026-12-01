function startMemory() {
  state.phase = 'show';
  state.expected = Array.from({ length: 5 }, () => Math.floor(Math.random() * 4));
  state.actual = [];
  const buttons = [...document.querySelectorAll('[data-signal]')];
  buttons.forEach((button) => {
    button.disabled = true;
    button.classList.remove('active');
  });
  $('memory-note').textContent = 'Запам’ятай сигнали';
  state.expected.forEach((signal, i) => {
    later(() => {
      buttons[signal].classList.add('active');
      $('memory-note').textContent = `Сигнал ${i + 1}: ${signal}`;
    }, i * 650);
    later(() => buttons[signal].classList.remove('active'), i * 650 + 450);
  });
  later(() => {
    state.phase = 'input';
    buttons.forEach((button) => { button.disabled = false; });
    $('memory-note').textContent = 'Відтвори п’ять сигналів';
  }, 3250);
}
