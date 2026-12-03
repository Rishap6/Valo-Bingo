const events = [
  'Whiff an entire mag', 'Instalock Reyna', 'Get one-tapped',
  'Win a 1v3 clutch', 'Teammate asks for skin', 'Accidental team flash',
  'Knife kill', 'Lose a 5v2', 'Blame the ping', 'Get a 4K',
  'Die while reloading', 'Toxic teammate', 'Get an ace', 'Spike forgotten',
  'Ability kill', 'Enemy says EZ', 'Random teammate sings', 'Win a thrifty',
  'Get Odin spammed', 'Die to a Classic', 'Ninja defuse', 'Enemy crouch sprays',
  'Bottom frag duelist', 'Perfect lineup', 'Get carried', 'Fall damage death',
  'Miss an easy kill', 'Sheriff one-tap', 'Wholesome teammate', 'Flawless round',
  'Die through smoke', 'Kill through smoke', 'Teammate goes AFK',
  'Kill with 1 HP', 'Fake defuse works', 'Someone dodges'
];
const lines = [];
for (let i = 0; i < 5; i++) {
  lines.push(Array.from({length: 5}, (_, j) => i * 5 + j));
  lines.push(Array.from({length: 5}, (_, j) => j * 5 + i));
}
lines.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
const board = document.querySelector('#board');
let card = [];
let marked = new Set([12]);

function newCard() {
  const shuffled = [...events];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  card = shuffled.slice(0, 24);
  card.splice(12, 0, 'FREE SPACE');
  marked = new Set([12]);
  render();
}

function render() {
  const wins = lines.filter(line => line.every(i => marked.has(i)));
  const winners = new Set(wins.flat());
  board.replaceChildren();
  card.forEach((event, i) => {
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.textContent = event;
    cell.classList.toggle('marked', marked.has(i));
    cell.classList.toggle('winner', winners.has(i));
    cell.setAttribute('aria-pressed', String(marked.has(i)));
    cell.disabled = i === 12;
    cell.addEventListener('click', () => {
      if (marked.has(i)) marked.delete(i);
      else marked.add(i);
      render();
      board.children[i].focus();
    });
    board.appendChild(cell);
  });
  document.querySelector('#progress').textContent = `${marked.size - 1} / 24 completed`;
  document.querySelector('#score').textContent = `${wins.length} bingo${wins.length === 1 ? '' : 's'}`;
  document.querySelector('#bar').style.width = `${(marked.size - 1) / 24 * 100}%`;
  document.querySelector('#message').textContent = marked.size === 25 ? 'FULL HOUSE!' : wins.length ? 'BINGO!' : '';
  try { localStorage.setItem('duby-bingo', JSON.stringify({card, marked: [...marked]})); } catch {}
}

document.querySelector('#reset').addEventListener('click', () => {
  marked = new Set([12]);
  render();
});
document.querySelector('#shuffle').addEventListener('click', newCard);
try {
  const saved = JSON.parse(localStorage.getItem('duby-bingo'));
  if (saved && Array.isArray(saved.card) && saved.card.length === 25 && saved.card[12] === 'FREE SPACE' && Array.isArray(saved.marked)) {
    card = saved.card;
    marked = new Set(saved.marked.filter(i => Number.isInteger(i) && i >= 0 && i < 25));
    marked.add(12);
  }
} catch {}
if (card.length === 25) render();
else newCard();
