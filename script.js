document.getElementById('tema').onclick = () => document.body.classList.toggle('dark');

const arriba = document.getElementById('top');
window.onscroll = () => arriba.style.display = scrollY > 500 ? 'block' : 'none';
arriba.onclick = () => scrollTo({ top: 0 });