const $ = (id) => document.getElementById(id);
const fields = [...document.querySelectorAll('[data-save]')];
const key = 'nextlab-mission06-v1';
function collect() {
  return Object.fromEntries(fields.map((el) => [el.id, el.type === 'checkbox' ? el.checked : el.value]));
}
function refresh() {
  const count = fields.filter((el) => el.type === 'checkbox' && el.checked).length;
  $('progress').textContent = `${Math.round(count / 6 * 100)}%`;
  $('progress-bar').value = count;
  $('score').textContent = [1, 2, 3, 4].reduce((sum, i) => sum + Number($(`k${i}`).value), 0);
  document.querySelectorAll('[data-test]').forEach((el) => {
    const empty = !$(el.dataset.test).value.trim();
    if (empty) el.value = 'notrun';
    el.disabled = empty;
  });
}
function save() {
  refresh();
  try {
    localStorage.setItem(key, JSON.stringify({ mission: 6, fields: collect(), theme: document.documentElement.dataset.theme }));
    $('save-status').textContent = 'Збережено локально';
  } catch {
    $('save-status').textContent = 'Сховище недоступне. Експортуй JSON.';
  }
}
function restore(data) {
  if (!data || data.mission !== 6 || !data.fields || typeof data.fields !== 'object' || Array.isArray(data.fields)) throw new Error('Невірний формат Місії 06');
  fields.forEach((el) => {
    const value = data.fields[el.id];
    if (el.type === 'checkbox') el.checked = value === true;
    else if (el.tagName === 'SELECT') {
      if ([...el.options].some((o) => o.value === value)) el.value = value;
    } else el.value = typeof value === 'string' ? value : '';
  });
  document.documentElement.dataset.theme = data.theme === 'dark' ? 'dark' : 'light';
  refresh();
}
fields.forEach((el) => el.addEventListener('input', () => {
  document.querySelectorAll('[data-test]').forEach((test) => {
    if (test.dataset.test === el.id) test.value = 'notrun';
  });
  save();
}));
try {
  const saved = localStorage.getItem(key);
  if (saved) restore(JSON.parse(saved));
} catch {
  $('save-status').textContent = 'Не вдалося відновити локальні дані.';
}
$('theme').onclick = () => {
  document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  save();
};
$('teacher').onclick = () => { $('teacher-panel').hidden = !$('teacher-panel').hidden; };
function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$('export-json').onclick = () => download('NEXTLAB_MISSION06_PROGRESS.json', JSON.stringify({ mission: 6, fields: collect(), theme: document.documentElement.dataset.theme }, null, 2), 'application/json');
$('export-md').onclick = () => download('NEXTLAB_MISSION06_REPORT.md', '# System Lockdown\n\n' + fields.map((el) => {
  const label = document.querySelector(`label[for="${el.id}"]`)?.textContent.trim() || el.id;
  return `## ${label}
${el.type === 'checkbox' ? el.checked : el.value}
`;
}).join('\n'), 'text/markdown');
$('import').onchange = async () => {
  try {
    const file = $('import').files[0];
    if (!file) return;
    const data = JSON.parse(await file.text());
    if (!confirm('Замінити поточний прогрес імпортованим?')) return;
    restore(data);
    save();
    $('io-status').textContent = 'Імпортовано';
  } catch (error) {
    $('io-status').textContent = 'Помилка імпорту: ' + error.message;
  } finally {
    $('import').value = '';
  }
};
document.querySelectorAll('[data-copy]').forEach((button) => {
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(button.previousElementSibling.textContent.trim());
      button.textContent = 'Скопійовано';
    } catch {
      button.textContent = 'Виділи текст промпту вручну';
    }
  };
});
let timer = null;
let left = 15;
function stopLab() { clearInterval(timer); timer = null; }
$('lab-start').onclick = () => {
  if (timer !== null || left === 0) return;
  timer = setInterval(() => {
    left -= 1;
    $('lab-clock').textContent = left;
    if (left === 0) stopLab();
  }, 1000);
};
$('lab-stop').onclick = stopLab;
$('lab-reset').onclick = () => { stopLab(); left = 15; $('lab-clock').textContent = left; };
$('random').onclick = () => { $('random-result').textContent = Array.from({ length: 5 }, () => Math.floor(Math.random() * 4)).join(', '); };
let phase = 'idle';
let pending = null;
let signalTime = 0;
$('reaction-lab').onclick = () => {
  if (phase === 'waiting') {
    clearTimeout(pending);
    phase = 'idle';
    $('reaction-note').textContent = 'Зарано!';
    $('reaction-lab').textContent = 'Повторити';
  } else if (phase === 'active') {
    $('reaction-note').textContent = `${Math.round(performance.now() - signalTime)} мс`;
    phase = 'idle';
    $('reaction-lab').textContent = 'Повторити';
  } else {
    phase = 'waiting';
    $('reaction-lab').textContent = 'ЧЕКАЙ';
    pending = setTimeout(() => {
      phase = 'active';
      signalTime = performance.now();
      $('reaction-lab').textContent = 'НАТИСКАЙ';
    }, 1500 + Math.random() * 2000);
  }
};
$('quiz-check').onclick = () => {
  const correct = ['1', '1', '2', '0', '1'];
  $('quiz-result').textContent = `${correct.filter((answer, i) => $(`q${i}`).value === answer).length}/5`;
};
refresh();
// Reset accordion state on page load
window.addEventListener('pageshow', () => {
  document.querySelectorAll('details').forEach((accordion) => {
    accordion.open = false;
  });
});
