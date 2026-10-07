(() => {
  const input = document.querySelector('[data-project-search]');
  if (!input) return;
  const cards = [...document.querySelectorAll('.projects > .project')];
  const status = document.querySelector('[data-project-search-status]');
  const normalize = value => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const entries = cards.map(card => ({card, text: normalize(card.textContent)}));
  const update = () => {
    const query = normalize(input.value);
    let count = 0;
    entries.forEach(({card, text}) => { card.hidden = !text.includes(query); if (!card.hidden) count++; });
    status.textContent = !query ? 'Todos os ' + count + ' projetos.' : count ? count + (count === 1 ? ' projeto encontrado.' : ' projetos encontrados.') : 'Nenhum projeto encontrado. Tente outro termo ou limpe a busca.';
  };
  input.addEventListener('input', update);
  document.querySelector('[data-project-search-clear]').addEventListener('click', () => {input.value = ''; update(); input.focus();});
  update();
})();
