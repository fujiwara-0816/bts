const menuButton = document.querySelector('.menu');
const navMenu = document.querySelector('.nav-menu');

menuButton.addEventListener('click', (e) => {
  e.stopPropagation();
  menuButton.classList.toggle('close'); // ← バツマーク切り替え
  navMenu.classList.toggle('open');     // ← メニュー開閉
});

document.addEventListener('click', (e) => {
  if (
    navMenu.classList.contains('open') &&
    !navMenu.contains(e.target) &&
    !menuButton.contains(e.target)
  ) {
    navMenu.classList.remove('open');
    menuButton.classList.remove('close');
  }
});
