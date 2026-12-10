const categories=[['all','Всё меню'],['share','К столу'],['starters','Закуски'],['base','Основное'],['salads','Салаты'],['desserts','Десерты']];
const dishes=[
  {
    "name": "Сицилийские оливки",
    "category": "share",
    "price": 18,
    "weight": 115,
    "description": "",
    "setEligible": true,
    "nutrition": {
      "sourceName": "Оливки",
      "sourceRow": 20,
      "sourceWeight": 115,
      "portion": {
        "kcal": 264.2535,
        "protein": 5.154515,
        "fat": 16.736795,
        "carbs": 22.05904
      },
      "per100": {
        "kcal": 229.78565217391304,
        "protein": 4.48218695652174,
        "fat": 14.553734782608696,
        "carbs": 19.18177391304348
      },
      "preliminary": false
    }
  },
  {
    "name": "Бри, пармезан, джем",
    "category": "share",
    "price": 18,
    "weight": 120,
    "description": "",
    "setEligible": true,
    "nutrition": {
      "sourceName": "Бри/Пармезан",
      "sourceRow": 14,
      "sourceWeight": 120,
      "portion": {
        "kcal": 347.82564102564106,
        "protein": 21.39974358974359,
        "fat": 17.084282051282052,
        "carbs": 25.771358974358975
      },
      "per100": {
        "kcal": 289.8547008547009,
        "protein": 17.833119658119656,
        "fat": 14.23690170940171,
        "carbs": 21.476132478632476
      },
      "preliminary": false
    }
  },
  {
    "name": "Хамон утиный",
    "category": "share",
    "price": 15,
    "weight": 30,
    "description": "",
    "setEligible": true
  },
  {
    "name": "Вяленые томаты",
    "category": "share",
    "price": 12,
    "weight": 95,
    "description": "",
    "setEligible": true,
    "nutrition": {
      "sourceName": "Вяленый томат",
      "sourceRow": 24,
      "sourceWeight": 95,
      "portion": {
        "kcal": 258.60349999999994,
        "protein": 6.710515,
        "fat": 12.348795,
        "carbs": 29.56954
      },
      "per100": {
        "kcal": 272.21421052631575,
        "protein": 7.063700000000001,
        "fat": 12.998731578947368,
        "carbs": 31.12583157894737
      },
      "preliminary": true
    }
  },
  {
    "name": "Корнишоны, луковички",
    "category": "share",
    "price": 12,
    "weight": 105,
    "description": "",
    "setEligible": true
  },
  {
    "name": "Артишоки",
    "category": "share",
    "price": 15,
    "weight": 95,
    "description": "",
    "setEligible": true,
    "nutrition": {
      "sourceName": "Артишоки",
      "sourceRow": 25,
      "sourceWeight": 95,
      "portion": {
        "kcal": 186.60350000000003,
        "protein": 5.734015,
        "fat": 6.165795,
        "carbs": 24.49354
      },
      "per100": {
        "kcal": 196.4247368421053,
        "protein": 6.035805263157895,
        "fat": 6.49031052631579,
        "carbs": 25.782673684210526
      },
      "preliminary": true
    }
  },
  {
    "name": "Сет «К столу»",
    "category": "share",
    "price": 35,
    "description": "Три позиции на выбор с отметкой «В сет 3 за 35 BYN».",
    "note": "Выберите три позиции из списка: сицилийские оливки; бри, пармезан, джем; хамон утиный; вяленые томаты; корнишоны, луковички; артишоки.",
    "isSet": true,
    "nutritionPending": "КБЖУ сета зависят от выбранных трёх закусок."
  },
  {
    "name": "Хамон",
    "category": "share",
    "price": 12,
    "weight": 35,
    "description": ""
  },
  {
    "name": "Креветки берблан",
    "category": "share",
    "price": 25,
    "weight": 130,
    "description": "",
    "nutrition": {
      "sourceName": "Креветки",
      "sourceRow": 9,
      "sourceWeight": 130,
      "portion": {
        "kcal": 283.87990654205606,
        "protein": 21.297144859813084,
        "fat": 21.22757757009346,
        "carbs": 1.8971317757009347
      },
      "per100": {
        "kcal": 218.36915887850466,
        "protein": 16.38241912293314,
        "fat": 16.328905823148816,
        "carbs": 1.4593321351545652
      },
      "preliminary": true
    }
  },
  {
    "name": "Ростбиф",
    "category": "share",
    "price": 25,
    "weight": 95,
    "description": "",
    "nutrition": {
      "sourceName": "Ростбиф",
      "sourceRow": 16,
      "sourceWeight": 95,
      "portion": {
        "kcal": 191.18383788625164,
        "protein": 21.911193244194227,
        "fat": 9.603569071076707,
        "carbs": 4.352149590557226
      },
      "per100": {
        "kcal": 201.24614514342278,
        "protein": 23.064413941257083,
        "fat": 10.109020074817586,
        "carbs": 4.581210095323396
      },
      "preliminary": false
    }
  },
  {
    "name": "Тунец татаки",
    "category": "share",
    "price": 20,
    "weight": 100,
    "description": "",
    "nutrition": {
      "sourceName": "Татаки тунец",
      "sourceRow": 22,
      "sourceWeight": 95,
      "portion": {
        "kcal": 134.38955217196596,
        "protein": 19.91350344827586,
        "fat": 3.54840172413793,
        "carbs": 4.2574965293327365
      },
      "per100": {
        "kcal": 141.46268649680627,
        "protein": 20.961582577132486,
        "fat": 3.735159709618874,
        "carbs": 4.481575294034459
      },
      "preliminary": false
    }
  },
  {
    "name": "Хрустящие оливки с моцареллой",
    "category": "share",
    "price": 20,
    "weight": 120,
    "description": "",
    "nutrition": {
      "sourceName": "Жареные оливки",
      "sourceRow": 7,
      "sourceWeight": 120,
      "portion": {
        "kcal": 434.24699999999996,
        "protein": 9.047093243243243,
        "fat": 36.95443918918919,
        "carbs": 15.760897972972971
      },
      "per100": {
        "kcal": 361.8725,
        "protein": 7.539244369369369,
        "fat": 30.79536599099099,
        "carbs": 13.134081644144143
      },
      "preliminary": true
    }
  },
  {
    "name": "Французский багет / бриошь",
    "category": "share",
    "price": 3,
    "weight": 40,
    "description": ""
  },
  {
    "name": "Креветки темпура",
    "category": "base",
    "price": 29,
    "weight": 135,
    "description": "Креветки, айоли, васаби.",
    "nutrition": {
      "sourceName": "Креветки темпура",
      "sourceRow": 10,
      "sourceWeight": 135,
      "portion": {
        "kcal": 353.6926923076923,
        "protein": 24.27246153846154,
        "fat": 21.66335576923077,
        "carbs": 15.681201923076925
      },
      "per100": {
        "kcal": 261.9945868945869,
        "protein": 17.97960113960114,
        "fat": 16.0469301994302,
        "carbs": 11.615705128205128
      },
      "preliminary": true
    }
  },
  {
    "name": "Французский чизбургер",
    "category": "base",
    "price": 35,
    "weight": 350,
    "description": "Мраморная говядина, соус трюфель-горчица, корнишон, сыр, вишневый кетчуп.",
    "nutrition": {
      "sourceName": "Французский чизбургер",
      "sourceRow": 17,
      "sourceWeight": 350,
      "portion": {
        "kcal": 1154.7305906593406,
        "protein": 52.61598569393569,
        "fat": 81.01834428164429,
        "carbs": 51.29760563695564
      },
      "per100": {
        "kcal": 329.9230259026687,
        "protein": 15.033138769695912,
        "fat": 23.148098366184083,
        "carbs": 14.656458753415897
      },
      "preliminary": true
    }
  },
  {
    "name": "Тост с ростбифом",
    "category": "base",
    "price": 32,
    "weight": 180,
    "description": "Ростбиф, багет, тоннато, битый огурец, дрессинг горчица, каперсы, оливковое масло.",
    "nutrition": {
      "sourceName": "Тост с ростбифом",
      "sourceRow": 8,
      "sourceWeight": 180,
      "portion": {
        "kcal": 526.7934114346375,
        "protein": 26.934311709819564,
        "fat": 35.632678650946104,
        "carbs": 24.625492120261647
      },
      "per100": {
        "kcal": 292.6630063525764,
        "protein": 14.963506505455312,
        "fat": 19.795932583858946,
        "carbs": 13.680828955700916
      },
      "preliminary": true
    }
  },
  {
    "name": "Тост с креветкой",
    "category": "base",
    "price": 32,
    "weight": 180,
    "description": "Креветка, багет, тоннато, битый огурец, дрессинг горчица, каперсы, оливковое масло.",
    "nutrition": {
      "sourceName": "Тост с креветкой",
      "sourceRow": 21,
      "sourceWeight": 150,
      "portion": {
        "kcal": 322.9487685774947,
        "protein": 21.836477526146098,
        "fat": 14.970959263191006,
        "carbs": 24.536754875363684
      },
      "per100": {
        "kcal": 215.29917905166315,
        "protein": 14.5576516840974,
        "fat": 9.980639508794003,
        "carbs": 16.35783658357579
      },
      "preliminary": true
    }
  },
  {
    "name": "Toast с тунцом конфи",
    "category": "base",
    "price": 32,
    "weight": 185,
    "description": "Тунец, багет, тоннато, перец маринованный, дрессинг горчица, каперсы, апельсиновое масло.",
    "nutritionPending": "КБЖУ уточняются: расчёт для варианта с тунцом конфи ещё не подтверждён."
  },
  {
    "name": "Нисуаз",
    "category": "salads",
    "price": 25,
    "weight": 350,
    "description": "Микс салат, стручковая фасоль, картофель baby, черри, яйцо, каламата, заправка.",
    "note": "Добавки на выбор: ростбиф / тунец конфи / креветка — +10 BYN.",
    "nutrition": {
      "sourceName": "Нисуаз",
      "sourceRow": 12,
      "sourceWeight": 350,
      "portion": {
        "kcal": 446.2445533235342,
        "protein": 11.639428682835211,
        "fat": 34.15153261473134,
        "carbs": 20.843096113016497
      },
      "per100": {
        "kcal": 127.49844380672405,
        "protein": 3.325551052238632,
        "fat": 9.757580747066097,
        "carbs": 5.955170318004713
      },
      "preliminary": true,
      "note": "Для базового салата без платных добавок."
    }
  },
  {
    "name": "Тартар говядина",
    "subtitle": "Французская классика",
    "category": "starters",
    "price": 30,
    "weight": 180,
    "description": "Говядина, корнишоны, каперсы, шалот, французская горчица, картофель фри, французский соус.",
    "nutrition": {
      "sourceName": "Тар-тар классика",
      "sourceRow": 23,
      "sourceWeight": 180,
      "portion": {
        "kcal": 538.9084450757575,
        "protein": 19.962435416666672,
        "fat": 43.008447727272724,
        "carbs": 17.665070265151517
      },
      "per100": {
        "kcal": 299.3935805976431,
        "protein": 11.09024189814815,
        "fat": 23.89358207070707,
        "carbs": 9.813927925084176
      },
      "preliminary": true
    }
  },
  {
    "name": "Тартар говядина",
    "subtitle": "Французский modern",
    "category": "starters",
    "price": 30,
    "weight": 143,
    "description": "Говядина, шалот, трюфельные грибы, масло трюфель, пармезан, трюфельный соус.",
    "nutrition": {
      "sourceName": "Тар-тар модерн",
      "sourceRow": 28,
      "sourceWeight": 143,
      "portion": {
        "kcal": 459.2338117647058,
        "protein": 20.381764482972134,
        "fat": 38.86983978947369,
        "carbs": 7.523503034055728
      },
      "per100": {
        "kcal": 321.1425257095845,
        "protein": 14.25298215592457,
        "fat": 27.181706146485094,
        "carbs": 5.261190932906103
      },
      "preliminary": false
    }
  },
  {
    "name": "Карпаччо с трюфельной бурратой",
    "category": "starters",
    "price": 35,
    "weight": 200,
    "description": "Говядина, буррата, айоли, трюфель, пармезан, каперсы, бальзамик.",
    "nutrition": {
      "sourceName": "Карпаччо с трюфельной бурратой",
      "sourceRow": 11,
      "sourceWeight": 192,
      "portion": {
        "kcal": 462.2286818181818,
        "protein": 32.212238417065386,
        "fat": 35.929450697767145,
        "carbs": 2.7854674840510367
      },
      "per100": {
        "kcal": 240.74410511363635,
        "protein": 16.77720750888822,
        "fat": 18.71325557175372,
        "carbs": 1.4507643146099152
      },
      "preliminary": true
    }
  },
  {
    "name": "Брускетты с пате из цыпленка",
    "category": "starters",
    "price": 19,
    "weight": 125,
    "description": "Бриошь, паштет из цыпленка, джем из сезонных ягод.",
    "nutrition": {
      "sourceName": "Пате из куриной печени",
      "sourceRow": 19,
      "sourceWeight": 125,
      "portion": {
        "kcal": 323.6398290598291,
        "protein": 13.490068376068375,
        "fat": 15.435624786324787,
        "carbs": 30.034059829059828
      },
      "per100": {
        "kcal": 258.91186324786327,
        "protein": 10.7920547008547,
        "fat": 12.348499829059831,
        "carbs": 24.02724786324786
      },
      "preliminary": false
    }
  },
  {
    "name": "French fries с трюфельным соусом",
    "category": "starters",
    "price": 20,
    "weight": 160,
    "description": "Картофель фри, пармезан, соус морнэ.",
    "nutritionPending": "КБЖУ уточняются: расчёт для варианта с соусом морнэ ещё не подтверждён."
  },
  {
    "name": "Хамон & страчателла",
    "category": "starters",
    "price": 25,
    "weight": 105,
    "description": "Хамон, страчателла, бальзамик, сезонная ягода, шнит, апельсиновое масло.",
    "nutrition": {
      "sourceName": "Парма со страчателлой",
      "sourceRow": 26,
      "sourceWeight": 105,
      "portion": {
        "kcal": 276.96,
        "protein": 12.3022,
        "fat": 23.7978,
        "carbs": 3.3425
      },
      "per100": {
        "kcal": 263.77142857142854,
        "protein": 11.71638095238095,
        "fat": 22.664571428571428,
        "carbs": 3.183333333333333
      },
      "preliminary": false
    }
  },
  {
    "name": "Маринованные перцы & страчателла",
    "category": "starters",
    "price": 25,
    "weight": 135,
    "description": "Перец маринованный, страчателла, анчоус, каперсы.",
    "nutrition": {
      "sourceName": "Маринованные перцы с страчателлой",
      "sourceRow": 27,
      "sourceWeight": 136,
      "portion": {
        "kcal": 238.23662337662336,
        "protein": 8.722563636363637,
        "fat": 18.075663636363632,
        "carbs": 7.930823376623378
      },
      "per100": {
        "kcal": 175.17398777692893,
        "protein": 6.413649732620321,
        "fat": 13.290929144385025,
        "carbs": 5.831487776928954
      },
      "preliminary": true
    }
  },
  {
    "name": "Canapé",
    "subtitle": "Креветка, бри, томат конфи",
    "category": "starters",
    "price": 20,
    "weight": 75,
    "description": "Креветка, бри, томат конфи, трюфельное масло.",
    "nutrition": {
      "sourceName": "Креветка / томат конфи / бри",
      "sourceRow": 6,
      "sourceWeight": 75,
      "portion": {
        "kcal": 134.50078947368422,
        "protein": 14.325368421052634,
        "fat": 8.378905263157895,
        "carbs": 0.5868947368421054
      },
      "per100": {
        "kcal": 179.3343859649123,
        "protein": 19.100491228070176,
        "fat": 11.171873684210528,
        "carbs": 0.7825263157894737
      },
      "preliminary": true
    }
  },
  {
    "name": "Canapé",
    "subtitle": "Хамон, персик, моцарелла",
    "category": "starters",
    "price": 20,
    "weight": 85,
    "description": "Хамон, персик, моцарелла.",
    "nutrition": {
      "sourceName": "Хамон/персик/моцарелла",
      "sourceRow": 13,
      "sourceWeight": 85,
      "portion": {
        "kcal": 168.25,
        "protein": 10.171,
        "fat": 12.0525,
        "carbs": 5.2325
      },
      "per100": {
        "kcal": 197.94117647058823,
        "protein": 11.965882352941176,
        "fat": 14.179411764705883,
        "carbs": 6.155882352941177
      },
      "preliminary": false
    }
  },
  {
    "name": "Крем Париж & шампань",
    "category": "desserts",
    "price": 20,
    "weight": 190,
    "description": "Мусс на основе маскарпоне, ягодный джем, сезонные ягоды, игристое.",
    "nutrition": {
      "sourceName": "Крем париж",
      "sourceRow": 29,
      "sourceWeight": 190,
      "portion": {
        "kcal": 609.9289568325348,
        "protein": 7.078752708379148,
        "fat": 46.78193896178614,
        "carbs": 41.57547217205676
      },
      "per100": {
        "kcal": 321.01524043817625,
        "protein": 3.725659320199551,
        "fat": 24.622073137782177,
        "carbs": 21.88182745897724
      },
      "preliminary": false
    }
  }
];
// The full menu follows the same category order as the tabs.
const categoryOrder = categories.slice(1).map(([id]) => id);
const orderedDishes = categoryOrder.flatMap(id => dishes.filter(dish => dish.category === id));

let active='all';
const grid=document.querySelector('#dishes'),search=document.querySelector('#search'),detail=document.querySelector('#detail');
function render(){const query=search.value.trim().toLocaleLowerCase('ru');const rows=orderedDishes.filter(d=>(active==='all'||d.category===active)&&[d.name,d.subtitle||'',d.description,d.note||''].join(' ').toLocaleLowerCase('ru').includes(query));grid.replaceChildren();for(const d of rows){const button=document.createElement('button');button.className='dish';button.setAttribute('aria-label',`${d.name}${d.subtitle?', '+d.subtitle:''}, ${d.price} BYN, подробнее`);const top=document.createElement('div');top.className='dish-top';const cat=document.createElement('span');cat.textContent=categories.find(c=>c[0]===d.category)[1];top.append(cat);if(d.setEligible){const badge=document.createElement('span');badge.className='set-eligible';badge.textContent='В сет 3 за 35 BYN';top.append(badge)}const title=document.createElement('h3');title.textContent=d.name;const desc=document.createElement('p');desc.className='ingredients';desc.textContent=ingredientText(d.description||'К общему столу');const bottom=document.createElement('div');bottom.className='dish-bottom';bottom.innerHTML=`<span class="price">${d.price}<small>BYN</small></span><span class="card-more">Подробнее</span>`;const weight=document.createElement('span');weight.className='dish-weight';weight.textContent=d.weight?`${d.weight} г`:'Вес зависит от выбранных позиций';button.append(top,title);if(d.subtitle && !d.description?.startsWith(d.subtitle)){const subtitle=document.createElement('p');subtitle.className='dish-subtitle';subtitle.textContent=d.subtitle;button.append(subtitle)}button.append(desc,weight,nutritionPreview(d),bottom);button.onclick=()=>openDish(d);grid.append(button)}document.querySelector('#count').textContent=`Позиций: ${rows.length}`;document.querySelector('#empty').hidden=rows.length!==0;scheduleDishFocus()}
const categoryNav = document.querySelector('#categories');
const categoryHighlight = document.createElement('span');
categoryHighlight.className = 'category-highlight';
categoryHighlight.setAttribute('aria-hidden', 'true');
categoryNav.append(categoryHighlight);

const categoryButtons = new Map(categories.map(([id, name]) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  button.dataset.category = id;
  button.setAttribute('aria-pressed', String(id === active));
  button.addEventListener('click', () => {
    if (active === id) return;
    categoryButtons.get(active).setAttribute('aria-pressed', 'false');
    active = id;
    button.setAttribute('aria-pressed', 'true');
    positionCategoryHighlight();
    render();

    const left = button.offsetLeft;
    const right = left + button.offsetWidth;
    const visibleLeft = categoryNav.scrollLeft;
    const visibleRight = visibleLeft + categoryNav.clientWidth;
    if (left < visibleLeft || right > visibleRight) {
      categoryNav.scrollTo({
        left: left < visibleLeft ? left : right - categoryNav.clientWidth,
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
    }
  });
  categoryNav.append(button);
  return [id, button];
}));

function positionCategoryHighlight() {
  const selected = categoryButtons.get(active);
  categoryHighlight.style.transform = `translate(${selected.offsetLeft}px, ${selected.offsetTop}px)`;
  categoryHighlight.style.width = `${selected.offsetWidth}px`;
  categoryHighlight.style.height = `${selected.offsetHeight}px`;
}

positionCategoryHighlight();
categoryNav.classList.add('has-highlight');
const categoryResize = new ResizeObserver(positionCategoryHighlight);
categoryResize.observe(categoryNav);
categoryButtons.forEach(button => categoryResize.observe(button));

function openDish(d){const host=document.querySelector('#detail-content');host.replaceChildren();const cat=document.createElement('p');cat.className='eyebrow';cat.textContent=categories.find(c=>c[0]===d.category)[1];const title=document.createElement('h2');title.id='detail-title';title.textContent=d.name;host.append(cat,title);if(d.subtitle && !d.description?.startsWith(d.subtitle)){const sub=document.createElement('p');sub.textContent=d.subtitle;host.append(sub)}const desc=document.createElement('p');desc.className='description';desc.textContent=ingredientText(d.description||'Подробный состав уточните у сотрудника');const price=document.createElement('span');price.className='price';price.textContent=`${d.price} BYN`;const weight=document.createElement('p');weight.className='dish-weight detail-weight';weight.textContent=d.weight?`Выход порции: ${d.weight} г`:'Выход зависит от выбранных позиций';host.append(desc,weight,price);if(d.note){const note=document.createElement('p');note.className='description';note.textContent=d.note;host.append(note)}const photo=document.createElement('div');photo.className='photo-pending';photo.textContent='Фотография блюда скоро появится';host.append(photo,nutritionDetails(d));showDialog(detail)}
function ingredientText(text) {
  return text.trim().replace(/[.。]+$/, '') + '.';
}
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function showDialog(dialog) {
  dialog.classList.remove('closing');
  dialog.showModal();
  dialog.scrollTop = 0;
}
function closeDialog(dialog) {
  if (!dialog.open || dialog.classList.contains('closing')) return;
  if (reducedMotion.matches) { dialog.close(); return; }
  dialog.classList.add('closing');
  const finish = () => { dialog.close(); dialog.classList.remove('closing'); };
  // Wait for this dialog's own animation, not an animation on a child.
  const animation = dialog.getAnimations().find(a => a.effect?.target === dialog);
  if (animation) animation.finished.then(finish, finish); else finish();
}
search.addEventListener('input', render);
document.querySelector('#original').onclick = () => showDialog(document.querySelector('#paper'));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => closeDialog(dialog);
  dialog.addEventListener('cancel', e => { e.preventDefault(); closeDialog(dialog); });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog(dialog);
  });
});

// Native page scrolling drives the opening scene; touch gestures stay native.
const introSection = document.querySelector('.logo-intro');
const introScene = document.querySelector('.intro-scene');
let introFrame = 0;
function updateIntro() {
  introFrame = 0;
  const progress = Math.min(1, Math.max(0, window.scrollY / introSection.offsetHeight));
  const moving = !reducedMotion.matches;
  document.documentElement.classList.toggle('motion-ready', moving);
  introScene.style.setProperty('--intro-scale', moving ? 1 + progress * 2.8 : 1);
  introScene.style.setProperty('--logo-opacity', moving ? Math.max(0, 1 - progress * 1.65) : 1);
  introScene.style.setProperty('--scene-opacity', moving ? Math.max(0, Math.min(1, (.97 - progress) / .52)) : 1);
  introScene.style.setProperty('--hint-opacity', moving ? Math.max(0, 1 - progress * 5) : 1);
  const hidden = moving && progress >= .97;
  introScene.classList.toggle('intro-finished', hidden);
  introScene.classList.toggle('intro-scrolled', moving && progress > .2);
  introScene.inert = hidden;
  introScene.setAttribute('aria-hidden', String(hidden));
}
function scheduleIntro() { if (!introFrame) introFrame = requestAnimationFrame(updateIntro); }
window.addEventListener('scroll', scheduleIntro, { passive: true });
window.addEventListener('resize', scheduleIntro);
window.addEventListener('pageshow', scheduleIntro);
reducedMotion.addEventListener('change', scheduleIntro);
updateIntro();

// Highlight the card nearest the middle of the phone screen.
const mobileMenu = window.matchMedia('(max-width: 600px)');
let centeredDish = null;
let dishFocusFrame = 0;

function updateDishFocus() {
  dishFocusFrame = 0;
  let nextDish = null;
  if (mobileMenu.matches && !reducedMotion.matches) {
    const viewportHeight = window.innerHeight;
    const viewportCenter = viewportHeight / 2;
    const menuBounds = grid.getBoundingClientRect();
    let closestDistance = Infinity;
    if (menuBounds.top < viewportHeight && menuBounds.bottom > 0) {
      for (const dish of grid.children) {
        const { top, bottom } = dish.getBoundingClientRect();
        if (top >= viewportHeight) break;
        if (bottom <= 0) continue;
        const distance = Math.abs((top + bottom) / 2 - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          nextDish = dish;
        }
      }
    }
  }

  if (nextDish === centeredDish) return;
  centeredDish?.classList.remove('dish-centered');
  nextDish?.classList.add('dish-centered');
  centeredDish = nextDish;
}

function scheduleDishFocus() {
  if (!dishFocusFrame) dishFocusFrame = requestAnimationFrame(updateDishFocus);
}

window.addEventListener('scroll', scheduleDishFocus, { passive: true });
window.addEventListener('resize', scheduleDishFocus);
window.addEventListener('pageshow', scheduleDishFocus);
mobileMenu.addEventListener('change', scheduleDishFocus);
reducedMotion.addEventListener('change', scheduleDishFocus);
render();

function nutritionElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function nutritionNumber(value, calories = false) {
  return value.toLocaleString('ru-RU', { maximumFractionDigits: calories ? 0 : 1 });
}

function nutritionBasis(dish, nutrition) {
  return dish.weight === nutrition.sourceWeight ? 'portion' : 'per100';
}

function nutritionPreview(dish) {
  const preview = nutritionElement('div', 'nutrition-preview');
  if (!dish.nutrition) {
    preview.append(nutritionElement('span', 'nutrition-preview-label', dish.isSet ? 'КБЖУ зависят от выбора закусок' : 'КБЖУ уточняются'));
    return preview;
  }
  const basis = nutritionBasis(dish, dish.nutrition);
  const values = dish.nutrition[basis];
  preview.append(
    nutritionElement('span', 'nutrition-preview-label', basis === 'portion' ? 'КБЖУ на порцию' : 'КБЖУ на 100 г'),
    nutritionElement('span', 'nutrition-summary', `${nutritionNumber(values.kcal, true)} ккал · Б ${nutritionNumber(values.protein)} · Ж ${nutritionNumber(values.fat)} · У ${nutritionNumber(values.carbs)} г`)
  );
  if (dish.nutrition.preliminary) preview.append(nutritionElement('span', 'nutrition-preliminary', 'Предварительный расчёт'));
  return preview;
}

function nutritionDetails(dish) {
  const section = nutritionElement('section', 'nutrition');
  section.setAttribute('aria-label', 'Пищевая ценность');
  section.append(nutritionElement('h3', 'nutrition-title', 'Пищевая ценность'));
  if (!dish.nutrition) {
    section.append(nutritionElement('p', 'nutrition-note', dish.nutritionPending || 'КБЖУ уточняются.'));
    return section;
  }
  section.append(nutritionPanel(dish, dish.nutrition));
  section.append(nutritionElement('p', 'nutrition-disclaimer', 'Значения рассчитаны по техкартам и носят ориентировочный характер.'));
  return section;
}

function nutritionPanel(dish, entry) {
  const panel = nutritionElement('div', 'nutrition-panel');
  const sameWeight = dish.weight === entry.sourceWeight;
  let basis = nutritionBasis(dish, entry);
  const controls = nutritionElement('div', 'nutrition-controls');
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'База КБЖУ');
  const buttons = [];
  (sameWeight ? ['portion', 'per100'] : ['per100']).forEach(option => {
    const button = nutritionElement('button', 'nutrition-basis', option === 'portion' ? 'На порцию' : 'На 100 г');
    button.type = 'button';
    button.onclick = () => { basis = option; paint(); };
    controls.append(button);
    buttons.push({ button, option });
  });
  const caption = nutritionElement('p', 'nutrition-caption');
  const grid = nutritionElement('dl', 'macro-grid');
  grid.setAttribute('aria-live', 'polite');
  panel.append(controls, caption, grid);
  if (entry.note) panel.append(nutritionElement('p', 'nutrition-note', entry.note));
  if (entry.preliminary) panel.append(nutritionElement('span', 'nutrition-preliminary', 'Предварительный расчёт'));
  if (!sameWeight) {
    panel.append(nutritionElement('p', 'nutrition-note', `Порция в расчёте — ${entry.sourceWeight} г, в меню — ${dish.weight} г. Здесь указаны значения на 100 г.`));
  }
  function paint() {
    buttons.forEach(({ button, option }) => button.setAttribute('aria-pressed', String(basis === option)));
    caption.textContent = basis === 'portion' ? `На порцию · ${entry.sourceWeight} г` : 'На 100 г';
    grid.replaceChildren();
    [['kcal', 'Ккал'], ['protein', 'Белки, г'], ['fat', 'Жиры, г'], ['carbs', 'Углеводы, г']].forEach(([key, label]) => {
      const item = nutritionElement('div', 'macro-item');
      item.append(nutritionElement('dt', '', label), nutritionElement('dd', '', nutritionNumber(entry[basis][key], key === 'kcal')));
      grid.append(item);
    });
  }
  paint();
  return panel;
}
