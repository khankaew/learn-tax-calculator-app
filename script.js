document.getElementById('calculate').addEventListener('click', () => {
  const incomeEl = document.getElementById('income');
  const resultEl = document.getElementById('result');
  try {
    const tax = calculateTax(incomeEl.value);
    resultEl.textContent = `Estimated tax: ${tax.toFixed(2)}`;
    resultEl.classList.remove('error');
  } catch (err) {
    resultEl.textContent = err.message;
    resultEl.classList.add('error');
  }
});