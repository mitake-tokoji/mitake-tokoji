(() => {
  const picker = document.getElementById('month-picker');
  const filter = document.querySelector('.cal-filter');
  const printButton = document.querySelector('.cal-print');
  const status = document.getElementById('calendar-status');
  if (!picker || !filter) return;
  filter.hidden = false;
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener('click', () => window.print());
  }
  const months = Array.from(document.querySelectorAll('.cal-month'));
  picker.addEventListener('change', () => {
    const value = picker.value;
    months.forEach(month => { month.hidden = value !== 'all' && month.dataset.month !== value; });
    document.querySelector('.cal-months').classList.toggle('cal-single', value !== 'all');
    status.textContent = value === 'all' ? '一年すべての月を表示しています。' : `${value}月を表示しています。`;
  });
})();
