function startReaction() {
  state.phase = 'waiting';
  $('reaction').textContent = 'ЧЕКАЙ';
  $('reaction').classList.remove('active');
  later(() => {
    state.phase = 'active';
    state.signalTime = performance.now();
    $('reaction').textContent = 'НАТИСКАЙ';
    $('reaction').classList.add('active');
  }, 1500 + Math.random() * 2000);
}
