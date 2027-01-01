(() => {
  const panel = document.getElementById('illustration');
  const input = panel.querySelector('input');
  const draw = () => {
    const start = Number(input.value) / 1000;
    const left = Math.exp(start), right = Math.exp(start + 1);
    panel.querySelector('#interval').setAttribute('x', 23 + start * 564 / Math.log(60));
    const selected = [];
    for (const point of panel.querySelectorAll('[data-divisor]')) {
      const n = Number(point.dataset.divisor);
      const inside = left < n && n <= right;
      if (inside) selected.push(n);
      point.setAttribute('fill', inside ? '#a54420' : '#20483b');
      point.querySelector('circle').setAttribute('r', inside ? 7 : 5);
    }
    const bounds = '(' + left.toFixed(2) + ', ' + right.toFixed(2) + ']';
    input.setAttribute('aria-valuetext', bounds);
    panel.querySelector('output').value = selected.length + (selected.length === 1 ? ' divisor' : ' divisors') +
      ' in ' + bounds + ' · ' + selected.join(', ');
  };
  input.addEventListener('input', draw);
  draw();
})();
