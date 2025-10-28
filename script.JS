// Seleção dos elementos principais
const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const restartBtn = document.getElementById('restart-btn');

// Função de pulo
function jump() {
  mario.classList.add('jump');
  setTimeout(() => {
    mario.classList.remove('jump');
  }, 500);
}

// Captura da tecla espaço
document.addEventListener('keydown', event => {
  if (event.code === 'Space') {
    jump();
  }
});

// Loop de detecção de colisão
const loop = setInterval(() => {
  const pipePosition = pipe.offsetLeft;
  const marioPosition = parseInt(
    window.getComputedStyle(mario).bottom.replace('px', '')
  );

  // Detecta colisão
  if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
    pipe.style.animation = 'none';
    pipe.style.left = ${pipePosition}px;

    mario.style.animation = 'none';
    mario.style.bottom = ${marioPosition}px;

    mario.src = './images/game-over.png';
    mario.style.width = '75px';
    mario.style.marginLeft = '50px';

    clearInterval(loop);
    restartBtn.style.display = 'block';
  }
}, 10);

// Botão de reinício
restartBtn.addEventListener('click', () => {
  location.reload();
});