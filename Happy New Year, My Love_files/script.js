const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
  revealObserver.observe(element);
});

const wishButton = document.getElementById('wishButton');
const wishResponse = document.getElementById('wishResponse');
const canvas = document.getElementById('confetti');
const context = canvas.getContext('2d');
let pieces = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function launchConfetti() {
  resizeCanvas();
  const colors = ['#f8f3ec', '#efb6a8', '#c99a62', '#b85c6b', '#a09ac7'];
  pieces = Array.from({ length: 110 }, () => ({
    x: canvas.width / 2,
    y: canvas.height * 0.72,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 12 - 5,
    gravity: 0.18 + Math.random() * 0.12,
    size: 4 + Math.random() * 7,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    spin: (Math.random() - 0.5) * 10
  }));

  function animate() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((piece) => {
      piece.vy += piece.gravity;
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rotation += piece.spin;
      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.rotation * Math.PI / 180);
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.65);
      context.restore();
    });
    pieces = pieces.filter((piece) => piece.y < canvas.height + 30);
    if (pieces.length) requestAnimationFrame(animate);
  }
  animate();
}

wishButton.addEventListener('click', () => {
  wishResponse.textContent = 'And I wish that your wish is me. ♡';
  wishButton.querySelector('span').textContent = 'Your wish is safe with me';
  launchConfetti();
});

window.addEventListener('resize', resizeCanvas);
