const cases = [
  [[0, 1, 2], [0, 1, 2], true],
  [[0, 1, 2], [0, 2, 1], false],
  [[0, 1, 2], [0, 1], false],
  [[0, 1], [0, 1, 2], false],
  [[0, 0, 2], [0, 0, 2], true],
  [[1, 2], ['1', '2'], false],
  [[], [], false],
  [[0, 1], null, false]
];
let passed = 0;
cases.forEach(([expected, actual, result], i) => {
  const observed = checkSequence(expected, actual);
  const ok = observed === result;
  if (ok) passed += 1;
  const li = document.createElement('li');
  li.textContent = `H0${i + 1}: ${ok ? 'PASS' : 'FAIL'} · ${JSON.stringify(expected)} / ${JSON.stringify(actual)} → ${observed}; очікується ${result}`;
  document.getElementById('results').append(li);
});
document.getElementById('summary').textContent = `${passed}/8 PASS`;
