const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button');
const projects = document.querySelectorAll('[data-type]');
filters.hidden = false;
function selectWork(active) {
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b === active)));
  projects.forEach(p => {
    p.hidden = active.dataset.kind !== 'all' && p.dataset.type !== active.dataset.kind;
  });
}
buttons.forEach(b => b.addEventListener('click', () => selectWork(b)));
function revealTarget(){
  if(location.hash === '#pipeline') selectWork(buttons[0]);
}
window.addEventListener('hashchange', revealTarget);
