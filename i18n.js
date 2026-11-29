'use strict';

// The stable keys in the catalog and the URL are independent of the display language.
window.I18n = (() => {
  const storageKey = 'sole-index-language';
  const languages = ['ru', 'en'];
  const root = document.documentElement;
  const browserLanguage = () => (navigator.languages || [])
    .concat(navigator.language || [])
    .map(value => value.split('-')[0].toLowerCase())
    .find(value => languages.includes(value)) || 'ru';
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  let language = languages.includes(saved) ? saved : browserLanguage();
  root.lang = language;

  const english = {
    'Sole Index — обзор': 'Sole Index — overview',
    'Каталог Nike US: новинки, бестселлеры, скидки, цены в долларах и календарь релизов Nike SNKRS.': 'Nike US catalog: new releases, best sellers, discounts, USD prices, and the Nike SNKRS release calendar.',
    'К каталогу': 'Skip to catalog',
    'Разделы каталога': 'Catalog sections',
    'Обзор': 'Overview',
    'Новинки': 'New',
    'Популярные': 'Popular',
    'Каталог': 'Catalog',
    'Скидки': 'Deals',
    'События': 'Events',
    'Скидки и акции': 'Deals and offers',
    'События Nike': 'Nike events',
    'Каталог обуви': 'Shoe catalog',
    'Каталог обуви Nike': 'Nike footwear catalog',
    'Язык сайта': 'Site language',
    'Оформление': 'Appearance',
    'Тема': 'Theme',
    'Тема сайта': 'Site theme',
    'Тема оформления': 'Appearance theme',
    'Графит': 'Graphite',
    'Светлая': 'Light',
    'Полночь': 'Midnight',
    'Поиск': 'Search',
    'Поиск по каталогу': 'Search the catalog',
    'Избранное': 'Favorites',
    'Избранное, сохранено {count}': 'Favorites, {count} saved',
    'Модели в фокусе': 'Featured shoes',
    'карусель': 'carousel',
    'МОДЕЛЬ В ФОКУСЕ': 'FEATURED SHOE',
    'Смотреть модель': 'View shoe',
    'Предыдущая модель': 'Previous shoe',
    'Следующая модель': 'Next shoe',
    'Показать {name}': 'Show {name}',
    '{name}, модель {index} из {count}': '{name}, shoe {index} of {count}',
    'Сортировка': 'Sort',
    'Рекомендуемые': 'Recommended',
    'Сначала дешевле': 'Price: low to high',
    'Сначала дороже': 'Price: high to low',
    'По размеру скидки': 'Biggest discount',
    'По названию': 'Name',
    'Скидки на Nike.com': 'Deals on Nike.com',
    'Тип предложения': 'Offer type',
    'Все предложения': 'All offers',
    'Сниженная цена': 'Price drops',
    'Акции Nike': 'Nike promotions',
    'Доп. −{percent}% по коду {code}': 'Extra {percent}% off with code {code}',
    'Цена в корзине Nike': 'See price in your Nike bag',
    'Доп. −{percent}% на выбранные модели': 'Extra {percent}% off select styles',
    '−{percent}% на выбранные Jordan': '{percent}% off select Jordan styles',
    '{count} {variants} · до {date} ET': '{count} {variants} · until {date} ET',
    'артикул': 'style',
    'артикула': 'styles',
    'артикулов': 'styles',
    '{offer} · до {date} ET. Условия на Nike.com.': '{offer} · until {date} ET. See Nike.com for terms.',
    'Название, расцветка или артикул': 'Name, colorway, or style code',
    'Закрыть поиск': 'Close search',
    'Категории обуви': 'Shoe categories',
    'Все модели': 'All shoes',
    'Фильтры': 'Filters',
    'Убрать фильтр {label}': 'Remove filter: {label}',
    'Категория': 'Category',
    'Для кого': 'For',
    'Цвет': 'Color',
    'Цена в USD': 'Price in USD',
    'От': 'From',
    'До': 'To',
    'Без лимита': 'Any price',
    'Верхняя граница должна быть больше или равна нижней.': 'Maximum price must be at least the minimum price.',
    'Закрыть фильтры': 'Close filters',
    'Сбросить': 'Reset',
    'Показать': 'Show results',
    'Показать · {count}': 'Show results · {count}',
    'Пока нет избранных моделей': 'No favorites yet',
    'Нажмите на сердце в карточке, чтобы сохранить пару.': 'Select the heart on a shoe to save it.',
    'Моделей не найдено': 'No shoes found',
    'Попробуйте другое название или измените фильтры.': 'Try a different search or change your filters.',
    'Перейти в каталог': 'Browse catalog',
    'Сбросить поиск и фильтры': 'Clear search and filters',
    'Показать ещё': 'Show more',
    'Показано {shown} из {count}': 'Showing {shown} of {count}',
    'В избранное: {name}': 'Add to favorites: {name}',
    'Удалить из избранного: {name}': 'Remove from favorites: {name}',
    'Добавлено в избранное': 'Added to favorites',
    'Удалено из избранного': 'Removed from favorites',
    'Распродано': 'Sold out',
    'Скоро': 'Coming soon',
    'Скоро в продаже': 'Coming soon',
    'Новинка': 'New',
    'Бестселлер': 'Best seller',
    'Закрыть карточку': 'Close shoe details',
    'Расцветка': 'Colorway',
    'Артикул': 'Style code',
    'Купить на Nike.com': 'Shop on Nike.com',
    'Посмотреть на Nike.com': 'View on Nike.com',
    'Цена Nike US на {date}. Размеры и наличие — на Nike.com.': 'Nike US price as of {date}. Check Nike.com for sizes and availability.',
    'Предыдущий ракурс': 'Previous view',
    'Следующий ракурс': 'Next view',
    '{name} — ракурс {index}': '{name} — view {index}',
    'Предстоящие релизы из календаря Nike SNKRS US. Время указано по Нью-Йорку (ET).': 'Upcoming releases from Nike SNKRS US. Times are shown in Eastern Time (ET).',
    'Календарь Nike SNKRS': 'Nike SNKRS calendar',
    'Спортивные события': 'Sports events',
    'Nike After Dark Tour · Мумбаи': 'Nike After Dark Tour · Mumbai',
    '12 декабря · забег на 10 км · регистрация закрыта': 'December 12 · 10K race · registration closed',
    'Афиша Nike': 'Nike event listings',
    'Локальные события и тренировки': 'Local events and workouts',
    'Релиз обуви': 'Footwear release',
    'Коллекционный релиз': 'Collectible release',
    'Открыть в SNKRS': 'Open in SNKRS',
    'Актуальное расписание по ссылке на календарь Nike.': 'See the Nike calendar for the latest schedule.',
    'Независимый каталог обуви Nike.': 'An independent Nike footwear catalog.',
    'Ассортимент и цены Nike US в USD.': 'Nike US assortment and prices in USD.',
    'Данные Nike US от {date}': 'Nike US data as of {date}',
    'Каталог на Nike.com': 'Catalog on Nike.com'
  };

  function t(key, values = {}) {
    const phrase = language === 'en' ? english[key] ?? key : key;
    return phrase.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }

  const annotations = [
    ['[data-i18n]', null],
    ['[data-i18n-label]', 'aria-label'],
    ['[data-i18n-title]', 'title'],
    ['[data-i18n-placeholder]', 'placeholder'],
    ['[data-i18n-role]', 'aria-roledescription'],
    ['[data-i18n-content]', 'content']
  ];
  let staticText;

  function render() {
    staticText ??= annotations.flatMap(([selector, attribute]) =>
      [...document.querySelectorAll(selector)].map(node => ({
        node, attribute, key: attribute ? node.getAttribute(attribute) : node.textContent.trim()
      }))
    );
    for (const { node, attribute, key } of staticText) {
      if (attribute) node.setAttribute(attribute, t(key));
      else node.textContent = t(key);
    }
    for (const button of document.querySelectorAll('[data-language]')) {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    }
  }

  function setLanguage(value, persist) {
    if (!languages.includes(value)) return;
    if (persist) {
      try { localStorage.setItem(storageKey, value); } catch {}
    }
    if (value === language) return;
    language = value;
    root.lang = value;
    if (!staticText) return;
    render();
    window.dispatchEvent(new Event('sole-language-change'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.language-picker').addEventListener('click', event => {
      const button = event.target.closest('[data-language]');
      if (button) setLanguage(button.dataset.language, true);
    });
  });
  window.addEventListener('storage', event => {
    if (event.key === storageKey) setLanguage(event.newValue || browserLanguage(), false);
  });

  const locale = () => language === 'en' ? 'en-US' : 'ru-RU';
  const numbers = new Map();
  const dates = new Map();
  function number(value) {
    if (!numbers.has(language)) numbers.set(language, new Intl.NumberFormat(locale()));
    return numbers.get(language).format(value);
  }
  function date(value, timeZone, showTime = false) {
    const key = [language, timeZone, showTime].join('/');
    if (!dates.has(key)) {
      dates.set(key, new Intl.DateTimeFormat(locale(), {
        dateStyle: 'long', timeZone, ...(showTime ? { timeStyle: 'short' } : {})
      }));
    }
    return dates.get(key).format(new Date(value));
  }

  return { get language() { return language; }, t, render, locale, number, date };
})();
