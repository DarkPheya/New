/* Язык, режим картинок и память браузера. Загружается первым: английский словарь нужен до построения дерева. */
const mem = { // localStorage бывает запрещён, сайт должен работать и без него
  get(k) { try { return localStorage.getItem('bee-' + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('bee-' + k, v); } catch { /* не запомним, и ладно */ } },
};
const LANG = mem.get('lang') === 'en' ? 'en' : 'ru';
document.documentElement.lang = LANG;
if (LANG === 'en') document.write('<script src="js/en.js"><\/script>');
