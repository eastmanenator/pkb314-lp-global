// Uruchamiany tylko na stronie wejściowej, przed wyświetleniem treści.
(() => {
  const choice = new URLSearchParams(location.search).get('lang');
  const language = navigator.language || navigator.languages?.[0] || '';
  const polish = /^pl(?:[-_]|$)/i.test(language.trim());

  if (choice === 'pl' || (choice !== 'en' && polish)) return;
  location.replace('en.html' + location.search + location.hash);
})();
