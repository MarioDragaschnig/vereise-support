const devices = document.querySelectorAll('[data-device]');
const steps = document.querySelectorAll('#steps button');
const shot = document.querySelector('#shot');
let device = 'iphone', step = 3;
function render() {
  devices.forEach(b => b.setAttribute('aria-pressed', b.dataset.device === device));
  steps.forEach((b,i) => b.setAttribute('aria-pressed', i === step));
  const path = "free10-" + device + (step + 1) + '.png';
  shot.classList.toggle('pad',device === 'ipad');
  shot.alt = steps[step].firstChild.textContent + ' – ' + steps[step].querySelector('span').textContent;
  shot.src = path;
  document.querySelector('#full').href = path;
}
devices.forEach(b => b.onclick = () => {device = b.dataset.device; render();});
steps.forEach((b,i) => b.onclick = () => {
  step = i;
  render();
  if (matchMedia('(max-width:760px)').matches) document.querySelector('.preview').scrollIntoView({block:'start'});
});
render();
