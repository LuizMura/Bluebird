const langBtn = document.getElementById('current-lang');
const langMenu = document.getElementById('lang-menu');
const langItems = Array.from(langMenu.querySelectorAll('li'));

function updateLangMenu(currentLang) {
  langItems.forEach(li => {
    li.style.display = li.getAttribute('data-lang') === currentLang ? 'none' : 'block';
  });
}

langBtn.addEventListener('click', () => {
  // Toggle menu aberto/fechado
  if (langMenu.style.display === 'block') {
    langMenu.style.display = 'none';
  } else {
    // Atualiza antes de abrir pra esconder atual
    const currentLang = langBtn.getAttribute('data-lang') || 'pt';
    updateLangMenu(currentLang);
    langMenu.style.display = 'block';
  }
});

langItems.forEach(item => {
  item.addEventListener('click', () => {
    const lang = item.getAttribute('data-lang');
    const imgSrc = item.querySelector('img').src;
    langBtn.querySelector('img').src = imgSrc;
    langBtn.setAttribute('data-lang', lang);
    langMenu.style.display = 'none';
    loadLanguage(lang);
  });
});

function loadLanguage(lang) {
  fetch(`lang/${lang}.json`)
    .then(response => {
      if (!response.ok) throw new Error('Erro ao carregar arquivo de idioma');
      return response.json();
    })
    .then(translations => {
      console.log('Traduções carregadas:', translations); // veja tudo no console

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[key]) {
          el.textContent = translations[key];
        } else {
          console.warn(`Chave de tradução não encontrada: ${key}`);
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[key]) {
          el.setAttribute('placeholder', translations[key]);
        }
      });

      document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (translations[key]) {
          el.setAttribute('aria-label', translations[key]);
        }
      });
    })
    .catch(error => console.error('Erro no loadLanguage:', error));
}



window.addEventListener('DOMContentLoaded', () => {
  const browserLang = navigator.language || navigator.userLanguage;
  let lang = 'pt'; // padrão

  if (browserLang.startsWith('it')) {
    lang = 'it';
  } else if (browserLang.startsWith('en')) {
    lang = 'en';
  }

  const langToFlag = {
    pt: 'br.png',
    en: 'gb.png',
    it: 'it.png'
  };

  const currentLangBtn = document.getElementById('current-lang');
  currentLangBtn.setAttribute('data-lang', lang);
  currentLangBtn.querySelector('img').src = `flags/${langToFlag[lang]}`;

  loadLanguage(lang);
});
