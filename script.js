// Exibe a data atual automaticamente no artigo
document.getElementById('date').innerText = new Date().toLocaleDateString('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric'
});

// Botão interativo de curtidas
let likes = 0;
const likeBtn = document.getElementById('like-btn');
const likeCount = document.getElementById('like-count');

likeBtn.addEventListener('click', () => {
  likes++;
  likeCount.innerText = likes;
});