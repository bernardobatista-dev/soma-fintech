// Os dados e o layout continuam legíveis quando o JavaScript está desativado.
const searchInput = document.querySelector('#search');
const categorySelect = document.querySelector('#category');
const exportButton = document.querySelector('#export-csv');
const emptyState = document.querySelector('#no-results');
const resultCount = document.querySelector('#result-count');
const valueToggle = document.querySelector('#toggle-values');
const navigation = document.querySelectorAll('.navigation a');

function normalizeText(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
}

// A tabela é a fonte única da busca, dos filtros e da exportação.
const transactions = Array.from(document.querySelectorAll('.transaction'), (row) => {
  const name = row.querySelector('.merchant-name').textContent;
  const method = row.querySelector('.method').textContent;
  const category = row.querySelector('.tag').textContent;
  const bank = row.querySelector('.bank-cell').textContent;
  const isoDate = row.querySelector('time').dateTime;
  const date = isoDate.split('-').reverse().join('/');
  const cents = Number(row.dataset.cents);

  return {
    row, name, method, category, bank, date, cents,
    searchText: normalizeText([name, method, category, bank, date].join(' '))
  };
});

function applyFilters() {
  const query = normalizeText(searchInput.value.trim());
  const category = categorySelect.value;
  let visibleCount = 0;

  for (const transaction of transactions) {
  const matchesText = transaction.searchText.includes(query);
  const matchesCategory = category === '' || transaction.category === category;
  const matches = matchesText && matchesCategory;
    transaction.row.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  emptyState.hidden = visibleCount > 0;
  exportButton.disabled = visibleCount === 0;
  resultCount.textContent = visibleCount === 1 ? '1 transação' : visibleCount + ' transações';
}

function toggleValues() {
  const hidden = document.body.classList.toggle('values-hidden');
  const action = hidden ? 'Mostrar valores' : 'Ocultar valores';
  valueToggle.setAttribute('aria-label', action);
  valueToggle.title = action;
}

function exportCsv() {
  const visible = transactions.filter((transaction) => !transaction.row.hidden);
  if (visible.length === 0) return;
  if (document.body.classList.contains('values-hidden')) {
  const confirmed = window.confirm(
    'O CSV inclui os valores ocultos na tela. Deseja continuar?'
  );
  if (!confirmed) return;
}

  const lines = [['Data', 'Descrição', 'Operação', 'Categoria', 'Conta', 'Valor (BRL)']];
  for (const transaction of visible) {
    const { date, name, method, category, bank, cents } = transaction;
    const value = (cents / 100).toFixed(2).replace('.', ',');
    lines.push([date, name, method, category, bank, value]);
  }

  const csvLines = [];

for (const line of lines) {
  const quotedCells = [];

  for (const cell of line) {
    const escapedCell = cell.replaceAll('"', '""');
    quotedCells.push('"' + escapedCell + '"');
  }

  csvLines.push(quotedCells.join(';'));
}

const csv = csvLines.join('\r\n');
  const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'soma-extrato.csv';
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function updateNavigation() {
  const matching = Array.from(navigation).find((link) => link.hash === window.location.hash);
  for (const link of navigation) {
    if (link === (matching || navigation[0])) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

searchInput.addEventListener('input', applyFilters);
categorySelect.addEventListener('change', applyFilters);
document.querySelector('#clear-filters').addEventListener('click', () => {
  searchInput.value = '';
  categorySelect.value = '';
  applyFilters();
  searchInput.focus();
});
valueToggle.addEventListener('click', toggleValues);
exportButton.addEventListener('click', exportCsv);
window.addEventListener('hashchange', updateNavigation);
updateNavigation();
document.documentElement.classList.add('interactive');
