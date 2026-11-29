'use strict';

// These translations describe the same products and specifications as the Russian catalog.
window.CatalogEnglish = (() => {
  const labels = {
    'Американский футбол': 'American football', 'Баскетбол': 'Basketball', 'Бег': 'Running',
    'Бейсбол': 'Baseball', 'Борьба': 'Wrestling', 'Ботинки': 'Boots', 'Волейбол': 'Volleyball',
    'Гольф': 'Golf', 'Лакросс': 'Lacrosse', 'Лёгкая атлетика': 'Track & field',
    'Пиклбол': 'Pickleball', 'Повседневные': 'Lifestyle', 'Лайфстайл': 'Lifestyle',
    'Походы': 'Hiking', 'Сандалии и шлёпанцы': 'Sandals & slides', 'Скейтбординг': 'Skateboarding',
    'Софтбол': 'Softball', 'Спортивные': 'Sports', 'Теннис': 'Tennis', 'Тренировки': 'Training',
    'Футбол': 'Soccer', 'Ходьба': 'Walking', 'Хоккей на траве': 'Field hockey', 'Чирлидинг': 'Cheerleading',
    'Детские': 'Kids', 'Женские': 'Women', 'Мужские': 'Men', 'Унисекс': 'Unisex',
    'Белый': 'White', 'Жёлтый': 'Yellow', 'Зелёный': 'Green', 'Золотой': 'Gold', 'Коричневый': 'Brown',
    'Красный': 'Red', 'Оранжевый': 'Orange', 'Разноцветный': 'Multicolor', 'Розовый': 'Pink',
    'Серый': 'Gray', 'Синий': 'Blue', 'Фиолетовый': 'Purple', 'Хаки': 'Khaki', 'Чёрный': 'Black',
    'Серебристый': 'Silver',
    'Назначение': 'Designed for', 'Подошва': 'Sole', 'Пластина': 'Plate', 'Верх': 'Upper',
    'Перепад': 'Heel-to-toe drop', 'Масса': 'Weight', 'Амортизация': 'Cushioning', 'Подмётка': 'Outsole',
    'Пена': 'Foam', 'Воздушная вставка': 'Air unit', 'Посадка': 'Fit',
    'Полумарафон и марафон по асфальту': 'Road half marathons and marathons',
    'ZoomX LT, ZoomX и Air Zoom': 'ZoomX LT, ZoomX and Air Zoom',
    'Карбоновая Flyplate': 'Carbon fiber Flyplate', 'Вязаный Atomknit': 'Knit Atomknit',
    '8 мм': '8 mm', 'Около 188 г в размере US M 8.5': 'About 188 g in a US men’s size 8.5',
    'Повседневная ходьба': 'Everyday walking', 'Текстиль и синтетическая кожа': 'Textile and synthetic leather',
    'Промежуточная подошва из пены': 'Foam midsole', 'Резина': 'Rubber',
    'Повседневная носка': 'Everyday wear', 'Воздушные камеры VaporMax Air': 'VaporMax Air units',
    'Текстиль и синтетический материал': 'Textile and synthetic materials',
    'Резиновые контактные зоны': 'Rubber at ground-contact points',
    'Гладкая кожа с перфорацией': 'Smooth perforated leather', 'Nike Air и пена': 'Nike Air and foam',
    'Резина с круговым рисунком': 'Rubber with a circular traction pattern',
    'Ежедневный бег по асфальту': 'Daily road running', 'Air Zoom во всю длину': 'Full-length Air Zoom',
    'Увеличено пространство в носке': 'Extra room in the toe box'
  };

  const types = {
    'баскетбольные кроссовки': 'basketball shoes', 'беговые кроссовки': 'running shoes',
    'борцовки': 'wrestling shoes', 'ботинки': 'boots', 'бутсы': 'cleats',
    'бутсы для американского футбола': 'football cleats', 'бутсы для лакросса': 'lacrosse cleats',
    'волейбольные кроссовки': 'volleyball shoes', 'вьетнамки': 'flip-flops',
    'кроссовки для баскетбола': 'basketball shoes', 'кроссовки для бега по асфальту': 'road running shoes',
    'кроссовки для бега по пересечённой местности': 'trail running shoes',
    'кроссовки для пиклбола': 'pickleball shoes', 'кроссовки для скейтбординга': 'skate shoes',
    'кроссовки для тренировок': 'training shoes', 'кроссовки для ходьбы': 'walking shoes',
    'кроссовки для чирлидинга': 'cheerleading shoes', 'кроссовки для шоссейных соревнований': 'road racing shoes',
    'легкоатлетические шиповки для прыжковых дисциплин': 'track and field spikes for jumping events',
    'мюли': 'mules', 'обувь для активного отдыха': 'outdoor footwear', 'обувь для бейсбола': 'baseball shoes',
    'обувь для гольфа': 'golf shoes', 'обувь для легкоатлетических метаний': 'track and field throwing shoes',
    'обувь для лёгкой атлетики': 'track and field shoes', 'обувь для пеших походов': 'hiking footwear',
    'обувь для софтбола': 'softball shoes', 'обувь для тренировок': 'training shoes',
    'обувь для ходьбы': 'walking shoes', 'обувь для хоккея на траве': 'field hockey shoes',
    'обувь на каждый день': 'everyday shoes', 'открытая обувь': 'open footwear', 'пинетки': 'booties',
    'сандалии': 'sandals', 'соревновательная обувь для шоссе и кросса': 'road and cross-country racing shoes',
    'соревновательная обувь для шоссейного бега': 'road racing shoes', 'тактические ботинки': 'tactical boots',
    'тапочки': 'slippers', 'теннисные кроссовки': 'tennis shoes', 'футбольная обувь': 'soccer footwear',
    'шиповки для бега на длинные дистанции': 'distance spikes', 'шиповки для кросса': 'cross-country spikes',
    'шиповки для спринтерских дистанций': 'sprint spikes', 'шлёпанцы': 'slides',
    'штангетки для тяжёлой атлетики': 'weightlifting shoes'
  };

  const audiences = {
    'детей младшего возраста': 'little kids', 'детей старшего возраста': 'big kids',
    'детей': 'kids', 'малышей': 'babies and toddlers', 'мужчин': 'men', 'женщин': 'women'
  };

  const sentences = {
    'Боковой каркас добавляет опоры многослойному верху.': 'A side cage adds support to the layered upper.',
    'В конструкторе Nike By You можно выбрать собственное сочетание цветов.': 'Nike By You lets you choose your own color combination.',
    'В межподошве используется амортизирующая пена Nike React.': 'The midsole uses Nike React foam for cushioning.',
    'В межподошве используется лёгкая упругая пена ZoomX.': 'The midsole uses lightweight, responsive ZoomX foam.',
    'В основе дизайна — форма первых Air Jordan 1 образца 1985 года.': 'The design is based on the original 1985 Air Jordan 1 silhouette.',
    'В отделке верха сочетаются кожа и замша.': 'The upper combines leather and suede.',
    'В отделке используется натуральная кожа с сохранённой лицевой поверхностью.': 'Full-grain leather is used in the construction.',
    'В подошву встроена пластина, которая придаёт ей жёсткость при отталкивании.': 'An integrated plate stiffens the sole as you push off.',
    'В системе Dynamic Air воздух перемещается между секциями с разным давлением при переносе веса.': 'Dynamic Air moves air between chambers at different pressures as your weight shifts.',
    'Вафельный рисунок подмётки даёт сцепление с поверхностью.': 'The waffle-pattern outsole provides traction.',
    'Версия MG подходит для нескольких типов футбольного покрытия.': 'The MG version is designed for multiple soccer surfaces.',
    'Верх выполнен из нейлона.': 'The upper is made from nylon.',
    'Верх выполнен из синтетической кожи.': 'The upper is made from synthetic leather.',
    'Верх дополнен светоотражающими деталями.': 'Reflective details accent the upper.',
    'Верх из вязаного материала Flyknit облегает стопу.': 'The Flyknit upper wraps around the foot.',
    'Верх из сетки с зонами разной плотности пропускает воздух.': 'The upper uses mesh with different densities for airflow.',
    'Верх пропускает воздух.': 'The upper allows air to circulate.',
    'Верх с сетчатыми участками пропускает воздух.': 'Mesh sections let air flow through the upper.',
    'Верх сочетает натуральную и синтетическую кожу.': 'The upper combines genuine and synthetic leather.',
    'Верх сшит из плотной парусины.': 'The upper is made from heavyweight canvas.',
    'Верх усилен тканью рипстоп с армирующей сеткой.': 'Ripstop fabric reinforces the upper.',
    'Воздушная амортизация Max Air смягчает приземление.': 'Max Air cushioning softens landings.',
    'Воздушная вставка Air Zoom добавляет упругости при отталкивании.': 'An Air Zoom unit adds spring as you push off.',
    'Волнистые панели отсылают к мышцам, шнуровка — к рёбрам, а линия подошвы — к позвоночнику.': 'The wavy panels evoke muscles, the lacing evokes ribs, and the sole follows the shape of a spine.',
    'Восемь воздушных трубок Dynamic Air проходят по всей длине подошвы и перераспределяют давление при шаге.': 'Eight full-length Dynamic Air tubes redistribute pressure with each step.',
    'Вставка вокруг пятки помогает удерживать стопу на месте.': 'A heel clip helps hold your foot in place.',
    'Встроенная пластина поддерживает стопу при смене направления.': 'An integrated plate supports your foot during changes of direction.',
    'Вязаный верх облегает стопу.': 'The knit upper wraps around the foot.',
    'Два слоя пены распределяют нагрузку под стопой.': 'Two layers of foam distribute pressure underfoot.',
    'Дуга в средней части силуэта напоминает китовый хвост, а линии на верхе вдохновлены изгибами пальм.': 'The midfoot arch recalls a whale’s tail, while the lines on the upper take inspiration from palm trees.',
    'За амортизацию отвечает пена Cushlon.': 'Cushlon foam provides cushioning.',
    'За амортизацию отвечает система Tuned Air.': 'Tuned Air provides cushioning.',
    'За сцепление с поверхностью отвечает подмётка Vibram.': 'A Vibram outsole provides traction.',
    'Замша придаёт верху выраженную фактуру.': 'Suede gives the upper a distinct texture.',
    'Застёжка-липучка помогает отрегулировать посадку.': 'A hook-and-loop closure lets you adjust the fit.',
    'Изогнутая вставка Air Zoom занимает всю длину подошвы и работает вместе с пеной ReactX.': 'A curved, full-length Air Zoom unit works with ReactX foam.',
    'Изогнутое ложе повторяет форму стопы.': 'A contoured footbed follows the shape of the foot.',
    'Кожаный верх сохраняет форму обуви.': 'The leather upper helps the shoe hold its shape.',
    'Конструкция Nike Free сочетает гибкую переднюю часть подошвы с опорой под пяткой.': 'Nike Free construction combines a flexible forefoot with support under the heel.',
    'Мембрана GORE-TEX защищает от воды.': 'A GORE-TEX membrane helps keep water out.',
    'Мягкая подкладка язычка уменьшает давление шнуровки.': 'A padded tongue reduces pressure from the laces.',
    'Мягкий край вокруг щиколотки делает посадку комфортнее.': 'A padded ankle collar adds comfort.',
    'Наружная часть подошвы выполнена из пены.': 'The outsole is made from foam.',
    'Низкий профиль силуэта отсылает к ранним теннисным моделям Nike.': 'The low profile takes its cues from early Nike tennis shoes.',
    'Низкий силуэт и рисунок подмётки отсылают к легкоатлетическим шиповкам, а поверхность переливается при движении.': 'The low profile and outsole pattern draw on track spikes, and the finish shimmers as you move.',
    'Пена ReactX смягчает нагрузку при касании земли.': 'ReactX foam cushions ground contact.',
    'Перфорация пропускает воздух.': 'Perforations allow airflow.',
    'Петля на верхе помогает надевать обувь.': 'A pull loop makes the shoes easier to put on.',
    'Подошва Turf рассчитана на короткий искусственный ворс.': 'The Turf outsole is designed for short-pile artificial turf.',
    'Подошва предназначена для грунтового корта.': 'The outsole is designed for clay courts.',
    'Подошва предназначена для искусственного газона.': 'The outsole is designed for artificial grass.',
    'Подошва предназначена для натурального поля с твёрдым грунтом.': 'The outsole is designed for firm natural grass.',
    'Подошва с воздушной вставкой Nike Air смягчает шаг.': 'A Nike Air unit in the sole cushions each step.',
    'Поперечные канавки позволяют подошве сгибаться при перекате.': 'Crosswise grooves let the sole flex as your foot rolls forward.',
    'При вулканизации подмётка соединяется с верхом для гибкой посадки.': 'Vulcanized construction bonds the outsole to the upper for a flexible fit.',
    'Прочная ткань CORDURA усиливает верх.': 'Durable CORDURA fabric reinforces the upper.',
    'Прошитые накладки и рельефные детали повторяют характерные линии беговых Air Max 90-х.': 'Stitched overlays and sculpted details echo the lines of 1990s Air Max running shoes.',
    'Резиновая подмётка устойчива к истиранию.': 'The rubber outsole resists abrasion.',
    'Ремешок в средней части помогает зафиксировать стопу.': 'A midfoot strap helps secure the foot.',
    'Рисунок протектора «ёлочка» помогает сохранять сцепление при смене направления.': 'A herringbone tread helps maintain grip when changing direction.',
    'Сетчатый верх с рядами накладок отсылает к беговым Air Pegasus 2006 года.': 'A mesh upper with layered overlays recalls the 2006 Air Pegasus.',
    'Силуэт отсылает к спортивной обуви начала 2000-х.': 'The silhouette recalls early-2000s sports footwear.',
    'Слой пены в подошве смягчает шаг.': 'A layer of foam in the sole cushions your step.',
    'Стёганые панели и голографическая эмблема сбоку сохраняют детали оригинальных AJ13.': 'Quilted panels and a holographic emblem carry over details from the original Air Jordan 13.',
    'У этой версии особо широкая колодка.': 'This version has an extra-wide fit.',
    'У этой версии широкая колодка.': 'This version has a wide fit.',
    'Цветная подмётка из резины gum rubber даёт сцепление с поверхностью.': 'A gum-rubber outsole provides traction.',
    'Широкая носочная часть оставляет пальцам больше пространства.': 'A wide toe box gives your toes more room.',
    'Эластичные шнурки упрощают надевание.': 'Elastic laces make the shoes easier to put on.',
    'Эта версия предназначена для игры на харде.': 'This version is designed for hard courts.',
    'Эта версия рассчитана на игру в зале.': 'This version is designed for indoor courts.'
  };

  const featured = {
    'IM5546-800': {
      short: 'A marathon racing shoe with a carbon fiber Flyplate and two layers of ZoomX foam.',
      description: 'The Alphafly 4 uses a top layer of ZoomX LT to keep weight down, with ZoomX below it to cushion landings. An updated Air Zoom unit sits beneath the forefoot. A wide carbon fiber Flyplate helps stabilize the transition through each stride. The knit Atomknit upper lets air circulate, and integrated midfoot threads help hold the foot in place.'
    },
    'CN0149-001': {
      short: 'Silver textile and layered chrome-finish overlays bring the 2006 Air Pegasus silhouette back to the streets.',
      description: 'The P-6000 takes its shape from the 2006 Air Pegasus. Horizontal and vertical synthetic leather overlays sit over breathable textile. The Metallic Silver colorway gives those overlays a chrome finish. A tall foam midsole cushions each step, while a rubber outsole provides grip for walking.'
    },
    'CW6973-600': {
      description: 'This red colorway carries over the lines of the 1998 Air Max Plus. A wavy cage wraps around the soft textile and synthetic upper, with individual VaporMax Air units visible underfoot. Rubber pods at ground-contact points add grip and help resist wear.'
    },
    'CW2288-111': {
      description: 'This Air Force 1 pairs white laces with a matching leather upper and sole. Toe perforations allow airflow, and a padded collar wraps around the ankle. Nike Air cushioning sits inside the sole. The circular outsole pattern recalls the pivot points of the original 1980s basketball shoe.'
    },
    'IB1873-702': {
      short: 'For daily road runs, with a curved, full-length Air Zoom unit and ReactX cushioning.',
      description: 'The Pegasus 42 is designed for regular road runs. ReactX foam softens landings, and a curved Air Zoom unit runs from heel to toe for a springy step. The forefoot gives the toes more room. The light Volt Tint upper is paired with Sapphire and dark green details.'
    }
  };

  function translateSentence(sentence) {
    if (Object.hasOwn(sentences, sentence)) return sentences[sentence];
    const drop = /^Перепад между пяткой и носком составляет ([\d,]+) мм\.$/.exec(sentence);
    if (drop) return 'The heel-to-toe drop is ' + drop[1].replace(',', '.') + ' mm.';
    const colorway = /^(?:Официальное название этой расцветки — |Расцветка Nike: )(.+)$/.exec(sentence);
    if (colorway) return 'Nike colorway: ' + colorway[1];
    throw new Error('Missing English product copy: ' + sentence);
  }

  function description(product) {
    if (Object.hasOwn(featured, product.id)) return featured[product.id].description;
    const start = product.name.length + ' — '.length;
    const text = product.description.slice(start);
    const stop = text.indexOf('.');
    const intro = text.slice(0, stop);
    const audience = Object.keys(audiences).find(group => intro.endsWith(' для ' + group));
    const type = audience ? intro.slice(0, -(' для ' + audience).length) : intro;
    if (!Object.hasOwn(types, type)) throw new Error('Missing English product type: ' + type);
    const headline = product.name + ' — ' + types[type] + (audience ? ' for ' + audiences[audience] : '') + '.';
    const rest = text.slice(stop + 1).trim();
    const translated = rest ? rest.split(/(?<=\.) (?=[А-ЯЁ])/u).map(translateSentence) : [];
    return [headline, ...translated].join(' ');
  }

  return {
    label: value => labels[value] ?? value,
    short: id => featured[id]?.short,
    description
  };
})();
