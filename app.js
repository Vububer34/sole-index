'use strict';

const $ = id => document.getElementById(id);
const html = value => String(value ?? '').replace(/[&<>"']/g, chr => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[chr]));
const { t, number:fmt, date:formatDate } = I18n;
const catalogLabel = value => I18n.language === 'en' ? CatalogEnglish.label(value) : value;
const text = (key, values) => html(t(key, values));
const money = value => '$' + Number(value).toLocaleString('en-US', {maximumFractionDigits:2});
const icons = {
  search:'<circle cx="10.5" cy="10.5" r="6.6"/><path d="m16 16 4.5 4.5"/>',
  heart:'<path d="M20.4 4.9a5.2 5.2 0 0 0-7.4 0l-1 1-1-1a5.2 5.2 0 0 0-7.4 7.4L12 21l8.4-8.7a5.2 5.2 0 0 0 0-7.4Z"/>',
  arrowUpRight:'<path d="M5 19 18 6M6 6h12v12"/>',arrowRight:'<path d="M4 12h15m-6-6 6 6-6 6"/>',arrowLeft:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  sort:'<path d="M4 6h14M4 12h10M4 18h6"/>',chevron:'<path d="m6 9 6 6 6-6"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.1"/><rect x="14" y="3" width="7" height="7" rx="1.1"/><rect x="3" y="14" width="7" height="7" rx="1.1"/><rect x="14" y="14" width="7" height="7" rx="1.1"/>',
  sliders:'<path d="M3 7h9m5 0h4M3 17h3m5 0h10"/><circle cx="14.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>'
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
$('search-open').innerHTML = icon('search');
const sections = {overview:'Каталог обуви',catalog:'Каталог обуви',new:'Новинки',popular:'Популярные',sale:'Скидки и акции',events:'События Nike',favorites:'Избранное'};
const defaults = () => ({category:[],gender:[],color:[],min:'',max:''});
const facets = [['category','Категория'],['gender','Для кого'],['color','Цвет']];
let filters = defaults();
let section = '', query = '', sort = 'featured', limit = 24, searchVisible = false;
let products = [], byId = new Map(), results = [], slide = 0, detailId = '', returnFocus = null;
let offerType = 'all', launches = [], catalogCheckedAt = '';
let favorites = new Set();
try { const stored = JSON.parse(localStorage.getItem('sole-index-favorites') || '[]'); if (Array.isArray(stored)) favorites = new Set(stored); } catch {}
const features = window.FEATURED || [];
const slides = features.filter(item => item.hero);
const quickCategories = ['Лайфстайл','Бег','Баскетбол','Тренировки','Футбол'];
const catName = value => value === 'Повседневные' ? 'Лайфстайл' : value;
const normalize = text => String(text||'').toLocaleLowerCase('ru').replaceAll('ё','е').replace(/['’]/g,'').replace(/[-/]/g,' ').replace(/\s+/g,' ').trim();

const localDate = value => formatDate(value,'Asia/Krasnoyarsk');
const easternDate = value => formatDate(value,'America/New_York',true);
const checkedLabel = () => catalogCheckedAt ? localDate(catalogCheckedAt) : '';
const favoriteLabel = (saved, name) => t(saved ? 'Удалить из избранного: {name}' : 'В избранное: {name}', { name });

function renderCatalogDate() {
  $('catalog-checked').textContent=catalogCheckedAt
    ? t('Данные Nike US от {date}', { date:checkedLabel() })
    : t('Ассортимент и цены Nike US в USD.');
}

function loadCatalog(rows, checkedAt) {
  const source = new Map(rows.map(p => [p.id,p]));
  const lineup = [...features.slice(1),...features.slice(0,1)];
  const featuredIds = new Set(lineup.map(p=>p.id));
  const names = new Set(lineup.map(p=>p.name)), firstColors=[], moreColors=[];
  for (const p of rows) {
    if (featuredIds.has(p.id)) continue;
    (names.has(p.name) ? moreColors : firstColors).push(p);
    names.add(p.name);
  }
  const featured = lineup.filter(p=>source.has(p.id)).map(p=>{
    const fresh=source.get(p.id);
    return {...p,...fresh,image:p.image,description:p.description};
  });
  products = [...featured, ...firstColors, ...moreColors];
  products.forEach(p => {
    p.category = catName(p.category);
    p.colorway = p.colorway || (Array.isArray(p.colors) ? p.colors.join(' / ') : p.colors) || p.color || '';
    const labels = [p.color,p.category,p.gender];
    p.searchText = normalize([p.name,p.id,p.colorway,p.subtitle,...labels,...labels.map(CatalogEnglish.label)].join(' '));
  });
  byId = new Map(products.map(p=>[p.id,p]));
  if (checkedAt) catalogCheckedAt=checkedAt;
  renderCatalogDate();
  if (section) {
    showSlide(slide,false);
    renderResults();
    if(section==='sale') renderOffers();
    route(false);
  }
}
window.setNikeCatalog = loadCatalog;
window.setNikeLaunches = rows => {
  launches = rows;
  if(section==='events') renderEvents();
};
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const easing = 'cubic-bezier(.22,.72,.22,1)';
const activeAnimations = new Set();
const elementAnimations = new WeakMap();

function animateMotion(element, frames, options) {
  elementAnimations.get(element)?.cancel();
  if (!motion.matches) return;
  const animation = element.animate(frames, { easing, ...options });
  elementAnimations.set(element, animation);
  activeAnimations.add(animation);
  animation.finished.then(
    () => activeAnimations.delete(animation),
    () => activeAnimations.delete(animation)
  );
}

motion.addEventListener('change', () => {
  if (!motion.matches) activeAnimations.forEach(animation => animation.cancel());
});

const navIndicator = $('nav-indicator');
const nav = navIndicator.parentElement;
const navLinks = [...nav.querySelectorAll('[data-nav]')];

function positionNavIndicator() {
  const link = navLinks.find(item => item.getAttribute('aria-current') === 'page');
  if (!link) {
    navIndicator.classList.remove('is-visible');
    return;
  }
  const tab = link.getBoundingClientRect();
  const track = nav.getBoundingClientRect();
  navIndicator.style.setProperty('--nav-x', (tab.left - track.left - nav.clientLeft) + 'px');
  navIndicator.style.setProperty('--nav-width', tab.width + 'px');
  navIndicator.classList.add('is-visible');
}

function updateNav() {
  for (const link of navLinks) {
    const current = link.dataset.nav === section;
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  positionNavIndicator();
}

const navResize = new ResizeObserver(positionNavIndicator);
navResize.observe(nav);
navLinks.forEach(link => navResize.observe(link));

const heroVisual = $('hero-visual');
const heroImages = slides.map((item, index) => {
  const image = index ? new Image() : $('hero-shoe');
  image.className = 'hero-shoe';
  image.alt = '';
  image.setAttribute('aria-hidden', 'true');
  image.src = item.image;
  if (index) heroVisual.append(image);
  return image;
});
const heroCopy = [$('hero-title'), $('hero-desc'), $('hero-price')];
$('hero-segs').innerHTML = slides.map((item,i)=>'<button type="button" data-slide="'+i+'"></button>').join('');

function animateHeroCopy(direction) {
  heroCopy.forEach((element, index) => {
    animateMotion(element,
      [{ opacity: .55, translate: direction * 8 + 'px 5px' }, { opacity: 1, translate: '0 0' }],
      { duration: 520, delay: index * 22, fill: 'backwards' }
    );
  });
}

function showSlide(index, announce = true) {
  if (!slides.length) return;
  const direction = index < slide ? -1 : 1;
  const next = (index + slides.length) % slides.length;
  if (announce && next === slide) return;
  if (announce) heroImages[slide].style.setProperty('--slide-x', -direction * 23 + 'px');
  slide = next;
  const p = slides[slide];
  const words = p.name.toUpperCase().replace(/^NIKE\s+/,'');
  $('hero-title').innerHTML = 'NIKE<br>' + html(words);
  $('hero-title').classList.toggle('long', words.length > 12);
  const summary=p.id === 'IM5546-800' ? 'Марафонская модель с карбоновой пластиной Flyplate и двумя слоями пены ZoomX.' : p.short;
  $('hero-desc').textContent = I18n.language === 'en' ? CatalogEnglish.short(p.id) ?? summary : summary;
  const current=byId.get(p.id);
  $('hero-price').innerHTML = current ? money(current.price)+'<small>USD</small>' : '';
  $('hero-details').disabled= !current;
  $('hero-code').textContent = p.sku;
  heroImages.forEach((image, index) => {
    const current = index === slide;
    image.classList.toggle('is-current', current);
    image.setAttribute('aria-hidden', String(!current));
    image.alt = current ? p.name + ' — ' + p.colorway : '';
  });
  $('hero').style.setProperty('--tint',['#a64822','#486073','#636b36'][slide % 3]);
  $('hero-number').textContent = String(slide+1).padStart(2,'0');
  $('hero-total').textContent = String(slides.length).padStart(2,'0');
  for (const button of $('hero-segs').children) {
    const index=Number(button.dataset.slide);
    button.setAttribute('aria-current',String(index===slide));
    button.setAttribute('aria-label',t('Показать {name}',{ name:slides[index].name }));
  }
  if (announce) {
    $('slide-status').textContent = t('{name}, модель {index} из {count}',{name:p.name,index:fmt(slide+1),count:fmt(slides.length)});
    animateHeroCopy(direction);
  }
}
$('hero-prev').onclick = () => showSlide(slide-1);
$('hero-next').onclick = () => showSlide(slide+1);
$('hero-segs').onclick = e => {const b=e.target.closest('[data-slide]');if(b) showSlide(Number(b.dataset.slide));};
$('hero-details').onclick = () => openProduct(slides[slide].id);
const allowTilt=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
let tiltFrame=0, pointerX=0, pointerY=0;
$('hero').addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft' && e.key!=='ArrowRight')return;
  e.preventDefault();showSlide(slide+(e.key==='ArrowLeft'?-1:1));
});
$('hero').addEventListener('pointermove',e=>{
  if(!allowTilt.matches)return;
  pointerX=e.clientX;pointerY=e.clientY;
  if(tiltFrame)return;
  tiltFrame=requestAnimationFrame(()=>{
    tiltFrame=0;
    const box=$('hero').getBoundingClientRect();
    const x=(pointerX-box.left)/box.width-.5,y=(pointerY-box.top)/box.height-.5;
    $('hero-visual').style.transform='translate('+x*18+'px,'+y*13+'px) rotate('+x*2.2+'deg)';
  });
});
function resetTilt(){
  cancelAnimationFrame(tiltFrame);tiltFrame=0;
  $('hero-visual').style.transform='';
}
$('hero').addEventListener('pointerleave',resetTilt);
allowTilt.addEventListener('change',resetTilt);
let touchStart = null;
$('hero').addEventListener('touchstart',e=>{touchStart=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
$('hero').addEventListener('touchend',e=>{
  if(!touchStart) return;
  const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];
  if(Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*2) showSlide(slide+(dx<0?1:-1));
  touchStart=null;
},{passive:true});

function inSection(p) {
  if(section==='favorites') return favorites.has(p.id);
  if(section==='new') return p.isNew;
  if(section==='popular') return p.isBest;
  if(section==='sale') {
    if(p.comingSoon||p.soldOut) return false;
    if(offerType==='markdown') return markdown(p)>0;
    if(offerType==='promotion') return livePromotion(p);
    return markdown(p)>0||livePromotion(p);
  }
  return true;
}
function markdown(p) {
  return p.originalPrice>p.price ? (p.originalPrice-p.price)/p.originalPrice : 0;
}
function livePromotion(p) {
  return p.promotion && Date.parse(p.promotion.expiresAt)>Date.now() ? p.promotion : null;
}

function offerLabel(offer) {
  if (offer.code && offer.percent) return t('Доп. −{percent}% по коду {code}',offer);
  if (offer.title==='See Price in Bag') return t('Цена в корзине Nike');
  if (/^Extra /i.test(offer.title) && offer.percent) return t('Доп. −{percent}% на выбранные модели',offer);
  if (/Select Jordan Styles/i.test(offer.title) && offer.percent) return t('−{percent}% на выбранные Jordan',offer);
  return offer.title;
}

function variantLabel(count) {
  const ending = new Intl.PluralRules(I18n.locale()).select(count);
  return t({one:'артикул',few:'артикула'}[ending] || 'артикулов');
}

function renderOffers() {
  for (const button of $('offers').querySelectorAll('[data-offer]')) {
    const active=button.dataset.offer===offerType;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  }
  const groups=new Map();
  for (const product of products) {
    if(product.comingSoon||product.soldOut) continue;
    const offer=livePromotion(product);
    if(!offer?.percent) continue;
    const label=offerLabel(offer);
    const key=label+'/'+offer.expiresAt;
    const previous=groups.get(key);
    if(previous) previous.count++;
    else groups.set(key,{label,offer,count:1});
  }
  $('offer-campaigns').innerHTML=[...groups.values()].sort((a,b)=>b.count-a.count).map(({label,offer,count})=>
    '<div class="offer-campaign"><strong>'+html(label)+'</strong><span>'+text('{count} {variants} · до {date} ET',{ count:fmt(count),variants:variantLabel(count),date:easternDate(offer.expiresAt) })+'</span></div>'
  ).join('');
}

$('offers').onclick=event=>{
  const button=event.target.closest('[data-offer]');
  if(!button) return;
  offerType=button.dataset.offer;
  limit=24;
  renderOffers();
  renderResults();
};
function matches(p, f, terms) {
  if(!inSection(p) || (f.min!=='' && p.price<Number(f.min)) || (f.max!=='' && p.price>Number(f.max))) return false;
  return facets.every(([key]) => !f[key].length || f[key].includes(p[key])) && terms.every(term => p.searchText.includes(term));
}
function renderFavorites() {
  $('favorites-open').innerHTML = icon('heart') + (favorites.size?'<span class="fav-dot">'+ Math.min(favorites.size,99) +'</span>':'');
  $('favorites-open').setAttribute('aria-label',t('Избранное, сохранено {count}',{count:fmt(favorites.size)}));
  $('favorites-open').classList.toggle('active',section==='favorites');
}
let noticeTimer, noticeKey;
function notify(message) {
  noticeKey=message;
  $('notice').textContent=t(message); $('notice').classList.add('show');
  clearTimeout(noticeTimer); noticeTimer=setTimeout(()=>$('notice').classList.remove('show'),1450);
}
function toggleFavorite(id) {
  const adding=!favorites.has(id);
  if(adding) favorites.add(id); else favorites.delete(id);
  try{localStorage.setItem('sole-index-favorites',JSON.stringify([...favorites]));}catch{}
  renderFavorites();
  if(section==='favorites') renderResults();
  document.querySelectorAll('[data-save]').forEach(b=>{
    if(b.dataset.save!==id) return;
    b.classList.toggle('on',adding); b.classList.toggle('filled',adding); b.setAttribute('aria-pressed',String(adding));
    b.setAttribute('aria-label',favoriteLabel(adding,byId.get(id).name));
  });
  notify(adding?'Добавлено в избранное':'Удалено из избранного');
}
function tags(p) {
  if(p.soldOut) return '<span class="product-tag best">'+text('Распродано')+'</span>';
  if(p.comingSoon) return '<span class="product-tag best">'+text('Скоро')+'</span>';
  const discount=markdown(p);
  const sale=discount ? '<span class="product-tag sale">−'+(discount>=.01?Math.round(100*discount)+'%':'$'+(p.originalPrice-p.price).toFixed(2))+'</span>' : '';
  if(p.isNew) return sale+'<span class="product-tag">'+text('Новинка')+'</span>';
  if(p.isBest && !sale) return '<span class="product-tag best">'+text('Бестселлер')+'</span>';
  return sale;
}

function photoSources(source, width) {
  const nikeAsset = /^https:\/\/static\.nike\.com\/a\/images\/(?:[^/]+\/)*([^/]+\/[^/?#]+)(?:[?#].*)?$/.exec(source);
  if (!nikeAsset) return { primary: source, fallback: '' };
  const base = 'https://static.nike.com/a/images/';
  const rendition = 'w_' + width + ',f_webp/' + nikeAsset[1];
  return { primary: base + 'e_trim/' + rendition, fallback: base + rendition };
}

function productPhoto(source, alt, width, lazy = false) {
  const { primary, fallback } = photoSources(source, width);
  return '<img class="shoe-photo" '+(lazy?'loading="lazy" ':'')+'decoding="async" src="'+html(primary)+'" data-fallback="'+html(fallback)+'" alt="'+html(alt)+'">';
}

document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.classList.contains('shoe-photo')) return;
  if (img.dataset.fallback) {
    const next = img.dataset.fallback;
    img.dataset.fallback = '';
    img.src = next;
    return;
  }
  img.hidden = true;
  img.parentElement.classList.add('photo-unavailable');
}, true);

function card(p,index) {
  const saved=favorites.has(p.id);
  const photo=productPhoto(p.image,p.name+' — '+p.colorway,530,index>=4);
  const price=money(p.price)+(markdown(p)?'<del>'+money(p.originalPrice)+'</del>':'');
  const offer=livePromotion(p);
  const promo=offer && !p.soldOut && !p.comingSoon && (section==='sale'||offer.code)
    ? '<span class="card-offer">'+html(offerLabel(offer))+'</span>' : '';
  return '<article class="product"><div class="product-tags">'+tags(p)+'</div><button type="button" class="save '+(saved?'on':'')+'" data-save="'+html(p.id)+'" aria-pressed="'+saved+'" aria-label="'+html(favoriteLabel(saved,p.name))+'">'+icon('heart')+'</button><button class="product-link" data-product="'+html(p.id)+'" aria-label="'+html(p.name+', '+p.colorway+', '+money(p.price))+'"><span class="photo">'+photo+'</span><span class="card-copy"><span class="card-category">'+html(catalogLabel(p.category))+'</span><span class="card-name">'+html(p.name)+'</span><span class="card-price">'+price+'</span><span class="card-color">'+html(p.colorway)+'</span>'+promo+'</span></button></article>';
}
function filterSize(f) {return facets.reduce((sum,[key])=>sum+f[key].length,0)+Number(f.min!=='')+Number(f.max!=='');}
const cardMotion = new IntersectionObserver(entries=>{
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    cardMotion.unobserve(entry.target);
    if (!motion.matches) continue;
    animateMotion(entry.target,
      [{ opacity: .72, translate: '0 9px' }, { opacity: 1, translate: '0 0' }],
      { duration: 480, delay: Number(entry.target.dataset.stagger)*26, fill: 'backwards' }
    );
  }
},{threshold:.10});
function observeCards(cards){
  cards.forEach((element,i)=>{
    element.dataset.stagger=i%4;
    cardMotion.observe(element);
  });
}
$('quick-filters').innerHTML=['',...quickCategories].map(c=>
  '<button class="chip" data-category="'+html(c)+'">'+(c?'':icon('grid'))+'<span></span></button>'
).join('');
function renderResults() {
  const terms=normalize(query).split(' ').filter(Boolean);
  results=products.filter(p=>matches(p,filters,terms));
  if(sort==='price-asc') results.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc') results.sort((a,b)=>b.price-a.price);
  if(sort==='discount') results.sort((a,b)=>markdown(b)-markdown(a));
  if(sort==='name') results.sort((a,b)=>a.name.localeCompare(b.name,'en'));
  $('catalog-title').textContent=t(sections[section]);
  $('result-count').textContent=fmt(results.length);
  for (const button of $('quick-filters').children) {
    const c=button.dataset.category;
    const active=c ? filters.category.length===1 && filters.category.includes(c) : !filters.category.length;
    button.lastElementChild.textContent=c ? catalogLabel(c) : t('Все модели');
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  }
  const n=filterSize(filters);
  $('filter-count').hidden=!n; $('filter-count').textContent=n;
  const chips=facets.flatMap(([key])=>filters[key].filter(v=>key!=='category'||filters.category.length>1||!quickCategories.includes(v)).map(v=>[key,v,catalogLabel(v)]));
  if(filters.min!=='') chips.push(['min',filters.min,t('От')+' '+money(filters.min)]);
  if(filters.max!=='') chips.push(['max',filters.max,t('До')+' '+money(filters.max)]);
  $('applied').innerHTML=chips.map(([key,value,label])=>'<button aria-label="'+text('Убрать фильтр {label}',{label})+'" data-remove="'+html(key)+'" data-value="'+html(value)+'">'+html(label)+icon('x')+'</button>').join('');
  cardMotion.disconnect();
  $('products').innerHTML=results.slice(0,limit).map(card).join('');
  observeCards([...$('products').children]);
  $('empty').hidden=!!results.length;
  if(!results.length) {
    const unsaved=section==='favorites' && !favorites.size;
    $('empty-title').textContent=t(unsaved?'Пока нет избранных моделей':'Моделей не найдено');
    $('empty-desc').textContent=t(unsaved?'Нажмите на сердце в карточке, чтобы сохранить пару.':'Попробуйте другое название или измените фильтры.');
    $('empty-reset').textContent=t(unsaved?'Перейти в каталог':'Сбросить поиск и фильтры');
  }
  updateMore();
}
function updateMore(){
  $('load-more').hidden=limit>=results.length;
  $('loaded-count').textContent=results.length?t('Показано {shown} из {count}',{shown:fmt(Math.min(limit,results.length)),count:fmt(results.length)}):'';
}
$('load-more').onclick=()=>{
  const start=limit; limit+=24;
  $('products').insertAdjacentHTML('beforeend',results.slice(start,limit).map((p,i)=>card(p,i+start)).join(''));
  observeCards([...$('products').children].slice(start));
  updateMore();
};
$('products').onclick=e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.save) toggleFavorite(b.dataset.save);
  else if(b.dataset.product) openProduct(b.dataset.product);
};
$('quick-filters').onclick=e=>{
  const b=e.target.closest('[data-category]');if(!b)return;
  filters.category=b.dataset.category?[b.dataset.category]:[]; limit=24;renderResults();
};
$('applied').onclick=e=>{
  const b=e.target.closest('[data-remove]');if(!b)return;
  const key=b.dataset.remove;
  if(Array.isArray(filters[key])) filters[key]=filters[key].filter(v=>v!==b.dataset.value);
  else filters[key]='';
  limit=24;renderResults();
};
$('sort-select').onchange=e=>{sort=e.target.value;limit=24;renderResults();};
function setSearch(open) {
  searchVisible=open; $('search-panel').hidden=!open; $('search-open').setAttribute('aria-expanded',String(open));
  if(open){$('catalog').scrollIntoView({block:'start',behavior:motion.matches?'smooth':'instant'});$('catalog-search').focus({preventScroll:true});}
  else {query='';$('catalog-search').value='';limit=24;renderResults();}
}
$('search-open').onclick=()=>{
  if(section==='events') {
    history.pushState(null,'','#catalog');
    route();
  }
  setSearch(!searchVisible);
};
$('search-close').onclick=()=>{setSearch(false);$('search-open').focus();};
$('catalog-search').oninput=e=>{query=e.target.value;limit=24;renderResults();};
$('catalog-search').onkeydown=e=>{if(e.key==='Escape') $('search-close').click();};
$('empty-reset').onclick=()=>{
  if(section==='favorites' && !favorites.size) location.hash='catalog';
  else{filters=defaults();setSearch(false);}
};
function filterFields(f) {
  const pool=products.filter(inSection);
  $('filter-fields').innerHTML=facets.map(([key,label])=>{
    const values=[...new Set([...pool.map(p=>p[key]).filter(Boolean),...f[key]])]
      .sort((a,b)=>catalogLabel(a).localeCompare(catalogLabel(b),I18n.locale()));
    return '<fieldset><legend>'+text(label)+'</legend><div class="choices">'+values.map(v=>'<label class="choice"><input type="checkbox" name="'+key+'" value="'+html(v)+'" '+(f[key].includes(v)?'checked':'')+'><span>'+html(catalogLabel(v))+'</span></label>').join('')+'</div></fieldset>';
  }).join('')+'<fieldset><legend>'+text('Цена в USD')+'</legend><div class="price-inputs"><label>'+text('От')+'<input type="number" name="min" min="0" step="0.01" placeholder="0" value="'+html(f.min)+'"></label><label>'+text('До')+'<input type="number" name="max" min="0" step="0.01" placeholder="'+text('Без лимита')+'" value="'+html(f.max)+'"></label></div></fieldset>';
  draftCount();
}
function readDraft(){
  const data=new FormData($('filter-form')),f=defaults();
  facets.forEach(([key])=>f[key]=data.getAll(key));
  f.min=data.get('min')||'';f.max=data.get('max')||'';return f;
}
function draftCount(){
  const f=readDraft(), terms=normalize(query).split(' ').filter(Boolean);
  const maxInput=$('filter-form').elements.namedItem('max');
  if(maxInput) maxInput.setCustomValidity(f.min!=='' && f.max!=='' && Number(f.max)<Number(f.min)?t('Верхняя граница должна быть больше или равна нижней.'):'');
  $('filter-apply').textContent=t('Показать · {count}',{count:fmt(products.filter(p=>matches(p,f,terms)).length)});
}
function lockBody(){document.body.classList.toggle('modal-open',!!document.querySelector('dialog[open]'));}
$('filter-open').onclick=()=>{filterFields(filters);$('filters-dialog').showModal();lockBody();};
$('filter-form').oninput=draftCount;
$('filter-close').onclick=()=>$('filters-dialog').close();
$('filter-reset').onclick=()=>filterFields(defaults());
$('filter-form').onsubmit=e=>{e.preventDefault();filters=readDraft();limit=24;renderResults();$('filters-dialog').close();};
$('filters-dialog').onclose=lockBody;

function openProduct(id){
  returnFocus=document.activeElement;
  history.pushState({soleProduct:true},'','#'+section+'/'+encodeURIComponent(id));route(false);
}
function closeProduct(){
  if(history.state?.soleProduct){history.back();return;}
  history.replaceState(null,'','#'+section);
  if($('product-dialog').open) $('product-dialog').close();
  detailId='';lockBody();
  if(returnFocus?.isConnected) returnFocus.focus({preventScroll:true});
}
function renderDetailText(p) {
  const content=$('detail-content');
  const saved=favorites.has(p.id);
  const specs={...p.specs,'Категория':p.category,'Для кого':p.gender,'Расцветка':p.colorway,'Артикул':p.id};
  const price=money(p.price)+(p.originalPrice>p.price?'<del>'+money(p.originalPrice)+'</del>':'');
  const offer=livePromotion(p);
  const unavailable=p.comingSoon||p.soldOut;
  const release=t(unavailable?'Посмотреть на Nike.com':'Купить на Nike.com');
  const description=I18n.language==='en'?CatalogEnglish.description(p):p.description;
  const descriptionList=Object.entries(specs).filter(([,value])=>value).map(([key,value])=>
    '<div><dt>'+html(catalogLabel(t(key)))+'</dt><dd>'+html(catalogLabel(value))+'</dd></div>'
  ).join('');
  let status='';
  if (unavailable) {
    status='<div class="availability">'+text(p.soldOut?'Распродано':'Скоро в продаже')+'</div>';
  } else if (offer) {
    status='<p class="detail-offer">'+text('{offer} · до {date} ET. Условия на Nike.com.', {
      offer:offerLabel(offer),date:easternDate(offer.expiresAt)
    })+'</p>';
  }
  const info=content.querySelector('.detail-info');
  const focused=info.contains(document.activeElement) ? document.activeElement.tagName : null;
  info.innerHTML='<span class="focus-label"><span></span>'+html(catalogLabel(p.category).toLocaleUpperCase(I18n.locale()))+'</span>'
    +'<h2 id="detail-title">'+html(p.name)+'</h2><div class="detail-price">'+price+'</div>'+status
    +'<p class="detail-desc">'+html(description)+'</p><dl class="details-list">'+descriptionList+'</dl>'
    +'<div class="detail-actions"><a class="primary" target="_blank" rel="noopener noreferrer" href="'+html(p.url)+'">'+html(release)+icon('arrowUpRight')+'</a>'
    +'<button class="icon-button detail-save '+(saved?'filled':'')+'" aria-label="'+html(favoriteLabel(saved,p.name))+'" aria-pressed="'+saved+'" data-save="'+html(p.id)+'">'+icon('heart')+'</button></div>'
    +'<p class="detail-note">'+text('Цена Nike US на {date}. Размеры и наличие — на Nike.com.',{date:checkedLabel()})+'</p>';
  info.querySelector('[data-save]').onclick=()=>toggleFavorite(p.id);
  if (focused) info.querySelector(focused).focus({preventScroll:true});
  content.querySelector('.detail-close').setAttribute('aria-label',t('Закрыть карточку'));
  const gallery=content.querySelector('.gallery-controls');
  if (gallery) {
    labelGallery(gallery);
    const image=content.querySelector('.detail-pic img');
    if (image.dataset.angle) image.alt=t('{name} — ракурс {index}',{name:p.name,index:fmt(image.dataset.angle)});
  }
}

function detail(p){
  detailId=p.id;
  const photo=productPhoto(p.image,p.name+' — '+p.colorway,700);
  $('detail-content').innerHTML='<div class="detail-wrap"><button class="small-icon detail-close" type="button">'+icon('x')+'</button><div class="detail-pic">'+photo+'</div><div class="detail-info"></div></div>';
  $('detail-content').querySelector('.detail-close').onclick=closeProduct;
  renderDetailText(p);
  loadGallery(p);
  if(!$('product-dialog').open) $('product-dialog').showModal();
  $('product-dialog').scrollTop=0;lockBody();
}
$('product-dialog').oncancel=e=>{e.preventDefault();closeProduct();};
for(const dlg of document.querySelectorAll('dialog')) {
  dlg.addEventListener('click',e=>{
    if(e.target!==dlg) return;
    const box=dlg.getBoundingClientRect();
    if(e.clientX>=box.left && e.clientX<=box.right && e.clientY>=box.top && e.clientY<=box.bottom) return;
    if(dlg.id==='product-dialog') closeProduct(); else dlg.close();
  });
}
function route(move=true){
  const [requested,rawId]=location.hash.slice(1).split('/');
  const next=Object.hasOwn(sections,requested)?requested:'overview';
  if(next!==section) {
    section=next;filters=defaults();query='';sort='featured';limit=24;searchVisible=false;
    offerType='all';
    $('sort-select').value=sort;$('catalog-search').value='';$('search-panel').hidden=true;$('search-open').setAttribute('aria-expanded','false');
    $('hero').hidden=section!=='overview';$('catalog').classList.toggle('standalone',section!=='overview');
    $('catalog').hidden=section==='events';
    $('events').hidden=section!=='events';
    $('offers').hidden=section!=='sale';
    updateNav();
    renderFavorites();renderResults();
    if(section==='sale') renderOffers();
    if(section==='events') renderEvents();
    if (move) {
      window.scrollTo({top:0,behavior:'instant'});
      animateMotion(section==='events'?$('events-title'):$('catalog-title'),
        [{ opacity: .62, translate: '0 5px' }, { opacity: 1, translate: '0 0' }],
        { duration: 390 }
      );
    }
    updateTitle();
  }
  const p=rawId&&byId.get(rawId);
  if(p && detailId!==p.id) detail(p);
  else if(!p && $('product-dialog').open){$('product-dialog').close();detailId='';lockBody();if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});}
}
function renderEvents(){
  const future=launches.filter(event=>Date.parse(event.startsAt)>Date.now());
  $('events-count').textContent=fmt(future.length);
  $('event-grid').innerHTML=future.map((event,index)=>{
    const [min,max]=event.prices;
    const price=min ? money(min)+(max>min?'–'+money(max):'') : '';
    const date=easternDate(event.startsAt);
    return '<article class="product event-card"><a class="product-link" target="_blank" rel="noopener noreferrer" href="'+html(event.url)+'"><span class="event-photo"><img '+(index>=4?'loading="lazy" ':'')+'decoding="async" src="'+html(event.image)+'" alt="'+html(event.name)+'"></span><span class="card-copy"><time class="card-category" datetime="'+html(event.startsAt)+'">'+html(date)+' ET</time><span class="card-name">'+html(event.name)+'</span><span class="event-price">'+price+'</span><span class="card-color">'+html(event.colorway||t(event.kind))+'</span><span class="event-open">'+text('Открыть в SNKRS')+' '+icon('arrowUpRight')+'</span></span></a></article>';
  }).join('') || '<p class="events-note">'+text('Актуальное расписание по ссылке на календарь Nike.')+'</p>';
  observeCards([...$('event-grid').querySelectorAll('.event-card')]);
  for (const event of $('events').querySelectorAll('[data-event-until]')) {
    event.hidden=Date.parse(event.dataset.eventUntil)<=Date.now();
  }
}
const galleryParts=new Map(), loadingGallery=new Set();
const galleryKey=sku=>[...sku].reduce((sum,c)=>sum+c.charCodeAt(0),0)%16;
window.receiveGallery=(key,part)=>{
  galleryParts.set(key,part);
  if(detailId && galleryKey(detailId)===key) mountGallery(byId.get(detailId),part[detailId]);
};
function loadGallery(p){
  const key=galleryKey(p.id);
  if(galleryParts.has(key)){mountGallery(p,galleryParts.get(key)[p.id]);return;}
  if(loadingGallery.has(key))return;
  loadingGallery.add(key);
  const script=document.createElement('script');script.src='assets/galleries/'+key+'.js';
  script.onerror=()=>loadingGallery.delete(key);document.head.append(script);
}
function labelGallery(controls) {
  controls.firstElementChild.setAttribute('aria-label',t('Предыдущий ракурс'));
  controls.lastElementChild.setAttribute('aria-label',t('Следующий ракурс'));
}

function mountGallery(p,additional){
  if(!p || !additional?.length)return;
  const frame=$('detail-content').querySelector('.detail-pic');
  if(!frame||frame.querySelector('.gallery-controls'))return;
  const photos=[p.image,...additional.filter(url=>url!==p.image && url!==p.sourceImage)];
  if(photos.length<2)return;
  const controls=document.createElement('div');controls.className='gallery-controls';
  controls.innerHTML='<button type="button">'+icon('arrowLeft')+'</button><span></span><button type="button">'+icon('arrowRight')+'</button>';
  labelGallery(controls);
  frame.append(controls);
  const img=frame.querySelector('img');
  let requestedAngle=0, imageRequest=0;
  const display = async next => {
    const revision = ++imageRequest;
    requestedAngle = next;
    const {primary,fallback}=photoSources(photos[next],700);
    const preload = new Image();
    preload.src = primary;
    let ready = await preload.decode().then(()=>true,()=>false);
    if (!ready && fallback && revision === imageRequest) {
      preload.src = fallback;
      ready = await preload.decode().then(()=>true,()=>false);
    }
    if (revision !== imageRequest || !frame.isConnected) return;
    frame.classList.toggle('angle',next>0);
    frame.classList.remove('photo-unavailable');
    img.hidden=false;
    img.dataset.fallback=ready?'':fallback;
    img.src=ready?preload.src:primary;
    img.dataset.angle=String(next+1);
    img.alt=t('{name} — ракурс {index}',{name:p.name,index:fmt(next+1)});
    if (ready) animateMotion(img,
      [{opacity:.55,scale:'.985'},{opacity:1,scale:'1'}],
      {duration:400}
    );
    controls.querySelector('span').textContent=(next+1)+' / '+photos.length;
  };
  controls.firstElementChild.onclick=()=>display((requestedAngle+photos.length-1)%photos.length);
  controls.lastElementChild.onclick=()=>display((requestedAngle+1)%photos.length);
  controls.querySelector('span').textContent='1 / '+photos.length;
}
window.addEventListener('hashchange',()=>route());
window.addEventListener('storage',e=>{if(e.key!=='sole-index-favorites')return;try{favorites=new Set(JSON.parse(e.newValue||'[]'));renderFavorites();renderResults();if(detailId)detail(byId.get(detailId));}catch{}});
function updateTitle() {
  document.title=t(section==='overview'?'Каталог обуви Nike':sections[section])+' — Sole Index';
}

window.addEventListener('sole-language-change', () => {
  const active = document.activeElement;
  const restoreProductFocus = active?.matches('#products button');
  const productSelector = button => button.dataset.save
    ? '[data-save="'+CSS.escape(button.dataset.save)+'"]'
    : '[data-product="'+CSS.escape(button.dataset.product)+'"]';
  const opener = returnFocus?.matches('#products button') ? productSelector(returnFocus) : null;
  positionNavIndicator();
  updateTitle();
  renderCatalogDate();
  showSlide(slide,false);
  renderFavorites();
  renderResults();
  if (opener) returnFocus=$('products').querySelector(opener);
  if (restoreProductFocus) $('products').querySelector(productSelector(active))?.focus({preventScroll:true});
  if(section==='sale') renderOffers();
  if(section==='events') renderEvents();
  if($('filters-dialog').open) {
    const field=active?.closest('#filter-fields input');
    const draft=readDraft();
    filterFields(draft);
    if (field) [...$('filter-fields').querySelectorAll('input')]
      .find(input=>input.name===field.name && (field.type!=='checkbox'||input.value===field.value))
      ?.focus({preventScroll:true});
  }
  if(detailId && $('product-dialog').open) renderDetailText(byId.get(detailId));
  if(noticeKey) $('notice').textContent=t(noticeKey);
});

I18n.render();
$('filter-apply').textContent=t('Показать');
showSlide(0,false);route(false);
requestAnimationFrame(() => {
  navIndicator.classList.add('is-ready');
  heroVisual.classList.add('is-ready');
});
