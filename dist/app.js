const categories=[['all','Всё меню'],['starters','Закуски'],['base','Основное'],['salads','Салаты'],['share','К столу'],['desserts','Десерты']];
const dishes=[
  {
    "name": "Сицилийские оливки",
    "category": "share",
    "price": 18,
    "weight": 115,
    "description": "",
    "setEligible": true
  },
  {
    "name": "Бри, пармезан, джем",
    "category": "share",
    "price": 18,
    "weight": 120,
    "description": "",
    "setEligible": true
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
    "setEligible": true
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
    "setEligible": true
  },
  {
    "name": "Любые 3 позиции из To share",
    "category": "share",
    "price": 35,
    "description": "Сет из трёх позиций на выбор.",
    "note": "Выберите три позиции из списка: сицилийские оливки; бри, пармезан, джем; хамон утиный; вяленые томаты; корнишоны, луковички; артишоки.",
    "isSet": true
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
    "description": ""
  },
  {
    "name": "Ростбиф",
    "category": "share",
    "price": 25,
    "weight": 95,
    "description": ""
  },
  {
    "name": "Тунец татаки",
    "category": "share",
    "price": 20,
    "weight": 100,
    "description": ""
  },
  {
    "name": "Хрустящие оливки с моцареллой",
    "category": "share",
    "price": 20,
    "weight": 120,
    "description": ""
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
    "description": "Креветки, айоли, васаби."
  },
  {
    "name": "Французский чизбургер",
    "category": "base",
    "price": 35,
    "weight": 350,
    "description": "Мраморная говядина, соус трюфель-горчица, корнишон, сыр, вишневый кетчуп."
  },
  {
    "name": "Toast ростбиф | креветка",
    "category": "base",
    "price": 32,
    "weight": 180,
    "description": "Ростбиф, багет, тоннато, битый огурец, дрессинг горчица, каперсы, оливковое масло."
  },
  {
    "name": "Toast с тунцом конфи",
    "category": "base",
    "price": 32,
    "weight": 185,
    "description": "Тунец, багет, тоннато, перец маринованный, дрессинг горчица, каперсы, апельсиновое масло."
  },
  {
    "name": "Нисуаз",
    "category": "salads",
    "price": 25,
    "weight": 350,
    "description": "Микс салат, стручковая фасоль, картофель baby, черри, яйцо, каламата, заправка.",
    "note": "Добавки на выбор: ростбиф / тунец конфи / креветка — +10 BYN."
  },
  {
    "name": "Тартар говядина",
    "subtitle": "Французская классика",
    "category": "starters",
    "price": 30,
    "weight": 180,
    "description": "Говядина, корнишоны, каперсы, шалот, французская горчица, картофель фри, французский соус."
  },
  {
    "name": "Тартар говядина",
    "subtitle": "Французский modern",
    "category": "starters",
    "price": 30,
    "weight": 143,
    "description": "Говядина, шалот, трюфельные грибы, масло трюфель, пармезан, трюфельный соус."
  },
  {
    "name": "Карпаччо с трюфельной бурратой",
    "category": "starters",
    "price": 35,
    "weight": 200,
    "description": "Говядина, буррата, айоли, трюфель, пармезан, каперсы, бальзамик."
  },
  {
    "name": "Брускетты с пате из цыпленка",
    "category": "starters",
    "price": 19,
    "weight": 125,
    "description": "Бриошь, паштет из цыпленка, джем из сезонных ягод."
  },
  {
    "name": "French fries с трюфельным соусом",
    "category": "starters",
    "price": 20,
    "weight": 160,
    "description": "Картофель фри, пармезан, соус морнэ."
  },
  {
    "name": "Хамон & страчателла",
    "category": "starters",
    "price": 25,
    "weight": 105,
    "description": "Хамон, страчателла, бальзамик, сезонная ягода, шнит, апельсиновое масло."
  },
  {
    "name": "Маринованные перцы & страчателла",
    "category": "starters",
    "price": 25,
    "weight": 135,
    "description": "Перец маринованный, страчателла, анчоус, каперсы."
  },
  {
    "name": "Canapé",
    "subtitle": "Креветка, бри, томат конфи",
    "category": "starters",
    "price": 20,
    "weight": 75,
    "description": "Креветка, бри, томат конфи, трюфельное масло."
  },
  {
    "name": "Canapé",
    "subtitle": "Хамон, персик, моцарелла",
    "category": "starters",
    "price": 20,
    "weight": 85,
    "description": "Хамон, персик, моцарелла."
  },
  {
    "name": "Крем Париж & шампань",
    "category": "desserts",
    "price": 20,
    "weight": 190,
    "description": "Мусс на основе маскарпоне, ягодный джем, сезонные ягоды, игристое."
  }
];
let active='all';
const grid=document.querySelector('#dishes'),search=document.querySelector('#search'),detail=document.querySelector('#detail');
function render(){const query=search.value.trim().toLocaleLowerCase('ru');const rows=dishes.map((dish,id)=>({...dish,id})).filter(d=>(active==='all'||d.category===active)&&[d.name,d.subtitle||'',d.description,d.note||''].join(' ').toLocaleLowerCase('ru').includes(query));grid.replaceChildren();for(const d of rows){const button=document.createElement('button');button.className='dish';button.setAttribute('aria-label',`${d.name}${d.subtitle?', '+d.subtitle:''}, ${d.price} BYN, подробнее`);const top=document.createElement('div');top.className='dish-top';const cat=document.createElement('span');cat.textContent=categories.find(c=>c[0]===d.category)[1];const n=document.createElement('span');n.className='number';n.textContent=String(d.id+1).padStart(2,'0');top.append(cat,n);if(d.setEligible){const badge=document.createElement('span');badge.className='set-eligible';badge.textContent='В сет 3 за 35 BYN';top.append(badge)}const title=document.createElement('h3');title.textContent=d.name;const desc=document.createElement('p');desc.textContent=d.subtitle||d.description||'К общему столу';const bottom=document.createElement('div');bottom.className='dish-bottom';bottom.innerHTML=`<span class="price">${d.price}<small>BYN</small></span><span class="arrow" aria-hidden="true">↗</span>`;const weight=document.createElement('span');weight.className='dish-weight';weight.textContent=d.weight?`${d.weight} г`:'Вес зависит от выбранных позиций';button.append(top,title,desc,weight,bottom);button.onclick=()=>openDish(d);grid.append(button)}document.querySelector('#count').textContent=`Позиций: ${rows.length}`;document.querySelector('#empty').hidden=rows.length!==0;document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===active)))}
for(const [id,name] of categories){const b=document.createElement('button');b.textContent=name;b.dataset.category=id;b.onclick=()=>{active=id;render()};document.querySelector('#categories').append(b)}
function openDish(d){const host=document.querySelector('#detail-content');host.replaceChildren();const cat=document.createElement('p');cat.className='eyebrow';cat.textContent=categories.find(c=>c[0]===d.category)[1];const title=document.createElement('h2');title.textContent=d.name;host.append(cat,title);if(d.subtitle){const sub=document.createElement('p');sub.textContent=d.subtitle;host.append(sub)}const desc=document.createElement('p');desc.className='description';desc.textContent=d.description||'Подробный состав уточните у сотрудника.';const price=document.createElement('span');price.className='price';price.textContent=`${d.price} BYN`;const weight=document.createElement('p');weight.className='dish-weight detail-weight';weight.textContent=d.weight?`Выход порции: ${d.weight} г`:'Выход зависит от выбранных позиций';host.append(desc,weight,price);if(d.note){const note=document.createElement('p');note.className='description';note.textContent=d.note;host.append(note)}const photo=document.createElement('div');photo.className='photo-pending';photo.textContent='Фотография блюда скоро появится';const nutrition=document.createElement('div');nutrition.className='nutrition';nutrition.innerHTML='<b>Пищевая ценность</b><p>Калории, белки, жиры и углеводы добавим после расчёта по техкарте. </p>';host.append(photo,nutrition);detail.showModal()}
search.addEventListener('input',render);document.querySelector('#original').onclick=()=>document.querySelector('#paper').showModal();document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})});render();
