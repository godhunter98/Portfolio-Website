const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit'
});
function showTime() {
  document.querySelector('#time').textContent = clock.format(new Date()) + ' IST';
}
showTime();
setInterval(showTime, 10000);

function setupChoices(selector, render) {
  const buttons = document.querySelectorAll(selector + ' button');
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
      render(index);
    });
  });
  render(0);
}

const trace = [
  'read_file("returns.py")\n\nreturn sum(changes)\n# Adding the rates gives 0%.',
  'edit_file("returns.py")\n\nvalue = 1\nfor rate in changes:\n    value *= 1 + rate\nreturn value - 1',
  'run_command("pytest -q")\n\n₹100 × 1.10 × 0.90 = ₹99\nReturn: −1%\n1 passed'
];
setupChoices('#steps', index => {
  document.querySelector('#trace').textContent = trace[index];
});

const stocks = document.querySelector('#stocks');
for (let i = 0; i < 50; i++) stocks.append(document.createElement('span'));
setupChoices('#days', index => {
  const advances = index === 0 ? 12 : 41;
  Array.from(stocks.children).forEach((stock, i) => stock.classList.toggle('up', i < advances));
  const explanation = index === 0
    ? 'A handful of heavily weighted stocks pulled the index up.'
    : 'Most stocks participated in the rise.';
  document.querySelector('#breadth').textContent =
    advances + ' advanced (blue), ' + (50 - advances) + ' declined. ' + explanation;
});

const quote = 'To be, or not to be';
const slider = document.querySelector('#position');
slider.max = quote.length - 1;
function showMask() {
  const end = Number(slider.value);
  const visible = document.createElement('mark');
  visible.textContent = quote.slice(0, end);
  document.querySelector('#quote').replaceChildren(visible, quote.slice(end));
  const next = quote[end] === ' ' ? 'a space' : '“' + quote[end] + '”';
  document.querySelector('#prediction').textContent =
    'The model sees the blue text. The next character it learns to predict is ' + next + '.';
}
slider.addEventListener('input', showMask);
showMask();
