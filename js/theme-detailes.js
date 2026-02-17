const themes = document.querySelectorAll('.theme-detailes');

window.addEventListener('scroll', () => {
  const centerY = window.innerHeight / 2;

  themes.forEach(theme => {
    const rect = theme.getBoundingClientRect();
    const themeCenter = rect.top + rect.height / 2;

    if (Math.abs(centerY - themeCenter) < rect.height / 2) {
      theme.classList.add('active');
    } else {
      theme.classList.remove('active');
    }
  });
});
