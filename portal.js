const buttons = [...document.querySelectorAll('.filters button')];
const cards = [...document.querySelectorAll('.resource')];
const query = document.querySelector('#resource-search');
const count = document.querySelector('#result-count');
let category = '';

function filterResources() {
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const card of cards) {
    const matchesCategory = !category || card.dataset.category === category;
    const matchesSearch = words.every(word => card.textContent.toLowerCase().includes(word));
    card.hidden = !matchesCategory || !matchesSearch;
    if (!card.hidden) shown++;
  }
  count.textContent = shown ? shown + ' 条资源' : '没有找到这类资源。换个关键词，或点「全部」。';
}
for (const button of buttons) {
  button.addEventListener('click', () => {
    category = button.dataset.filter;
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    filterResources();
  });
}
query.addEventListener('input', filterResources);
filterResources();

if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('[data-offline]')) {
    link.href = 'data:application/octet-stream;base64,' + link.dataset.offline;
  }
  document.querySelector('.web-download').hidden = true;
  document.querySelector('a[href$="jiegeban-offline.html"]').removeAttribute('download');
}

for (const link of document.querySelectorAll('a[href^="#prompt-"]')) {
  link.addEventListener('click', () => {
    document.getElementById(link.hash.slice(1)).open = true;
  });
}

for (const button of document.querySelectorAll('.copy')) {
  button.addEventListener('click', async () => {
    const text = button.closest('details').querySelector('.prompt-text').textContent;
    const feedback = button.nextElementSibling;
    feedback.replaceChildren();
    try {
      await navigator.clipboard.writeText(text);
      feedback.textContent = '已复制';
    } catch {
      const selection = document.createElement('textarea');
      selection.className = 'copy-fallback';
      selection.value = text;
      selection.readOnly = true;
      selection.rows = 6;
      selection.setAttribute('aria-label', '手动复制这条 Prompt');
      feedback.append('请复制下方已选中的文字。', selection);
      selection.select();
    }
  });
}
