const tiles = document.querySelectorAll('.tile');
const counterSpan = document.getElementById('counter');
let revealedCount = 0;

const totalTiles = tiles.length;
const imageUrl = '1.jpg'; // replace with your image path

tiles.forEach((tile, index) => {
  const col = index % 3; // 3 columns
  const row = Math.floor(index / 3); // 2 rows

  const x = -col * 100; // background position X
  const y = -row * 100; // background position Y

  // Store background position for each tile
  tile.dataset.bgX = x;
  tile.dataset.bgY = y;

  // Initially, show solid color
  tile.style.backgroundColor = '#666';

  tile.addEventListener('click', () => {
    if (!tile.dataset.revealed || tile.dataset.revealed === 'false') {
      // Reveal this part of the image
      tile.style.backgroundImage = `url("${imageUrl}")`;
      tile.style.backgroundSize = '300px 200px';
      tile.style.backgroundPosition = `${x}px ${y}px`;
      
      // Remove solid color
      tile.style.backgroundColor = '';

      // Mark as revealed
      tile.dataset.revealed = 'true';

      // Update counter
      revealedCount++;
      document.getElementById('counter').textContent = revealedCount;
    }
  });
});