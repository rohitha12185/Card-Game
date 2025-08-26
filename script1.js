const cards = ['A', 'A', 'B', 'B', 'C', 'C'];
let shuffled = [];
let flipped = [];
let matched = [];

function startGame() {
  shuffled = cards.sort(() => 0.5 - Math.random());
  const board = document.getElementById("gameBoard");
  board.innerHTML = "";

  shuffled.forEach((value, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerText = "?";
    card.dataset.value = value;
    card.dataset.index = index;
    card.onclick = () => flipCard(card);
    board.appendChild(card);
  });

  flipped = [];
  matched = [];
}

function flipCard(card) {
  if (flipped.length >= 2 || matched.includes(card.dataset.index)) return;

  card.innerText = card.dataset.value;
  flipped.push(card);

  if (flipped.length === 2) {
    const [first, second] = flipped;
    if (first.dataset.value === second.dataset.value) {
      matched.push(first.dataset.index, second.dataset.index);
      flipped = [];
    } else {
      setTimeout(() => {
        first.innerText = "?";
        second.innerText = "?";
        flipped = [];
      }, 1000);
    }
  }
}
