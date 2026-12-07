const comparison = document.getElementById('zuvi-comparison');
const picker = comparison?.querySelector('.comparison-picker');

if (picker) {
  function selectOpponent() {
    comparison.dataset.opponent = picker.querySelector('input:checked').value;
  }

  picker.addEventListener('change', selectOpponent);
  window.addEventListener('pageshow', selectOpponent);
  selectOpponent();
  picker.hidden = false;
}
