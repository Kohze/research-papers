(() => {
  const panel = document.getElementById('illustration');
  const range = panel.querySelector('input');
  const cells = panel.querySelector('#residue-cells');
  const draw = () => {
    const start = Number(range.value);
    const matches = [];
    cells.replaceChildren();
    for (let x = start; x < start + 10; x++) {
      const coprime = Boolean(x % 2 && x % 3 && x % 5);
      const cell = document.createElement('span');
      if (coprime) matches.push(x);
      cell.style.cssText = 'padding:6px 0;border-radius:4px;background:' + (coprime ? '#17584f;color:white' : '#ebece6;color:#242b28');
      cell.append(String(x), document.createElement('br'), coprime ? '1' : '0');
      cells.append(cell);
    }
    panel.querySelector('output').value = matches.length + ' of 10 are coprime to 30. The matching integers are ' + matches.join(', ') + '.';
  };
  range.addEventListener('input', draw);
  draw();
})();
