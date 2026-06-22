/* Theme & RTL Toggle Manager - Pre-render logic to prevent flashes/reflows */
(function() {
  // Theme Manager
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark-theme');
  } else if (savedTheme === 'light') {
    document.documentElement.classList.remove('dark-theme');
  } else {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark-theme');
    }
  }

  // RTL Manager
  const savedRTL = localStorage.getItem('rtl');
  if (savedRTL === 'true') {
    document.documentElement.setAttribute('dir', 'rtl');
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
  }
})();
