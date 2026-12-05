'use strict';
// Barber — журнал записей одного барбера. Данные хранятся только на телефоне (IndexedDB).
(() => {
const VER = '1.0';
const T = {
uz:{cal:'Kalendar',cli:'Mijozlar',rep:'Hisobot',set:'Sozlamalar',day:'Kun',week:'Hafta',today:'Bugun',earned:'Ishlandi',served:'Mijozlar',avg:'O‘rtacha chek',left:'qoldi',sum:'so‘m',add:'Yozish',plan:'Kutilmoqda',done:'Bajarildi',noshow:'Kelmadi',dayoff:'Dam olish kuni',newrec:'Yangi yozuv',search:'Ism yoki telefon',newcl:'Yangi mijoz',name:'Ism',phone:'Telefon',note:'Izoh',notePh:'Masalan: yon tomonlar qisqa',save:'Saqlash',cancel:'Bekor qilish',amount:'Summa',move:'Ko‘chirish',del:'O‘chirish',delq:'Yozuv o‘chirilsinmi?',yesdel:'Ha, o‘chirish',back:'Orqaga',toplan:'Kutilmoqdaga qaytarish',call:'Qo‘ng‘iroq',busy:'Bu vaqt band',booked:'Yozildi',moved:'Ko‘chirildi',deleted:'O‘chirildi',savedT:'Saqlandi',visits:'tashrif',hist:'Tashriflar tarixi',month:'Oy',period:'Davr',revenue:'Tushum',vs:'oldingi davrga nisbatan',bydays:'Kunlar bo‘yicha',top:'Eng ko‘p to‘lagan mijozlar',lost:'Uzoq kelmaganlar',lostSub:'45 kundan ortiq kelmagan — qo‘ng‘iroq qilib chaqiring',lang:'Til',hours:'Ish vaqti',daysoff:'Dam olish kunlari',step:'Jadval qadami',min:'daq',pin:'Kirish',chpin:'PIN-kodni o‘zgartirish',bio:'Face ID / barmoq izi',bk:'Zaxira nusxa',exp:'Faylga saqlash',imp:'Fayldan tiklash',lastbk:'Oxirgi nusxa',bkWarn:'Bir haftadan ko‘p bo‘ldi — nusxa oling',lock:'Qulflash',enter:'PIN-kodni kiriting',newpin:'Yangi PIN-kod',again:'PIN-kodni takrorlang',wrong:'Noto‘g‘ri PIN-kod',pinok:'PIN-kod o‘zgartirildi',notfound:'Topilmadi',edit:'Tahrir',editcl:'Mijozni tahrirlash',delcl:'Mijozni o‘chirish',delclq:'Mijoz va uning tarixi o‘chirilsinmi?',needName:'Ismni kiriting',needAmt:'Summani kiriting',freeT:'Bo‘sh vaqtlar',noFree:'Bu kunda bo‘sh vaqt yo‘q',nobody:'Hozircha bo‘sh',noData:'Bu davrda tashrif yo‘q',
gm:'Xayrli tong',gd:'Xayrli kun',ge:'Xayrli kech',nextCl:'Keyingi mijoz',firstRec:'Birinchi yozuv',noNext:'Kutilayotgan yozuv yo‘q',earnedDay:'kun davomida ishlandi',dayTotal:'Kun yakuni',sched:'Jadval',freeSlot:'Bo‘sh',bookCl:'Mijozni yozish',nearest:'Eng yaqin bo‘sh vaqt bugun',none:'yo‘q',date:'Sana',
setpin:'PIN-kod o‘ylab toping (4 raqam)',pinset:'PIN-kod o‘rnatildi',mismatch:'PIN-kodlar mos kelmadi — qaytadan',forgot:'PIN-kodni unutdingizmi?',wipeP:'PIN-kodni tiklashning iloji yo‘q. Barcha mijozlar va yozuvlar o‘chiriladi. Keyin ularni zaxira nusxa faylidan tiklash mumkin.',wipeYes:'Ha, hammasini o‘chirish',
bioNo:'Bu telefonda mavjud emas',bioFail:'Yoqib bo‘lmadi',never:'hali olinmagan',expOk:'Nusxa saqlandi',impQ:'Hozirgi ma’lumotlar fayldagi ma’lumotlar bilan almashtiriladi.',impNow:'Hozir',impFile:'Faylda',impYes:'Ha, tiklash',impOk:'Ma’lumotlar tiklandi',impBad:'Bu Barber zaxira fayli emas',
inst:'Ilovani bosh ekranga o‘rnating',instIos:'Safari’da «Ulashish» tugmasi → «Bosh ekranga». Brauzerdagi va o‘rnatilgan ilovadagi ma’lumotlar alohida saqlanadi — o‘rnatilgan ilovada ishlang.',instAnd:'Chrome menyusi ⋮ → «Ilovani o‘rnatish». Brauzerdagi va o‘rnatilgan ilovadagi ma’lumotlar alohida saqlanadi — o‘rnatilgan ilovada ishlang.',instBtn:'O‘rnatish',hide:'Yopish',bkBar:'Zaxira nusxa olish vaqti keldi',storeErr:'Ma’lumotlarni saqlab bo‘lmadi',noCl:'Mijozlar hali yo‘q — pastda yangisini qo‘shing',emptyCli:'Hali mijozlar yo‘q. «+» ni bosing yoki kalendardan yozing.',dataInfo:'Ma’lumotlar faqat shu telefonda saqlanadi.',
ago:n=>n<=0?'bugun':n===1?'kecha':n+' kun oldin',cnt:n=>n+' mijoz',visN:n=>n+' tashrif',recsN:n=>n+' yozuv',waitS:n=>n+' soniyadan keyin urinib ko‘ring'},
ru:{cal:'Календарь',cli:'Клиенты',rep:'Отчёты',set:'Настройки',day:'День',week:'Неделя',today:'Сегодня',earned:'Заработано',served:'Клиентов',avg:'Средний чек',left:'впереди',sum:'сум',add:'Записать',plan:'Ожидается',done:'Выполнено',noshow:'Не пришёл',dayoff:'Выходной день',newrec:'Новая запись',search:'Имя или телефон',newcl:'Новый клиент',name:'Имя',phone:'Телефон',note:'Заметка',notePh:'Например: коротко по бокам',save:'Сохранить',cancel:'Отмена',amount:'Сумма',move:'Перенести',del:'Удалить',delq:'Удалить запись?',yesdel:'Да, удалить',back:'Назад',toplan:'Вернуть в «Ожидается»',call:'Позвонить',busy:'Это время уже занято',booked:'Записано',moved:'Перенесено',deleted:'Удалено',savedT:'Сохранено',visits:'визитов',hist:'История визитов',month:'Месяц',period:'Период',revenue:'Выручка',vs:'к прошлому периоду',bydays:'По дням',top:'Больше всех заплатили',lost:'Давно не приходили',lostSub:'больше 45 дней — позвоните и пригласите',lang:'Язык',hours:'Рабочие часы',daysoff:'Выходные дни',step:'Шаг сетки',min:'мин',pin:'Вход',chpin:'Сменить PIN-код',bio:'Face ID / отпечаток',bk:'Резервная копия',exp:'Сохранить в файл',imp:'Восстановить из файла',lastbk:'Последняя копия',bkWarn:'Прошло больше недели — сделайте копию',lock:'Заблокировать',enter:'Введите PIN-код',newpin:'Новый PIN-код',again:'Повторите PIN-код',wrong:'Неверный PIN-код',pinok:'PIN-код изменён',notfound:'Не найдено',edit:'Изменить',editcl:'Изменить клиента',delcl:'Удалить клиента',delclq:'Удалить клиента и его историю?',needName:'Введите имя',needAmt:'Введите сумму',freeT:'Свободное время',noFree:'В этот день нет свободного времени',nobody:'Пока пусто',noData:'В этом периоде нет визитов',
gm:'Доброе утро',gd:'Добрый день',ge:'Добрый вечер',nextCl:'Следующий клиент',firstRec:'Первая запись',noNext:'Ожидающих записей нет',earnedDay:'заработано за день',dayTotal:'Итог дня',sched:'Расписание',freeSlot:'Свободно',bookCl:'Записать клиента',nearest:'Ближайшее свободное сегодня',none:'нет',date:'Дата',
setpin:'Придумайте PIN-код (4 цифры)',pinset:'PIN-код установлен',mismatch:'PIN-коды не совпали — ещё раз',forgot:'Забыли PIN-код?',wipeP:'PIN-код восстановить нельзя. Все клиенты и записи будут удалены. Потом их можно вернуть из файла резервной копии.',wipeYes:'Да, удалить всё',
bioNo:'На этом телефоне недоступно',bioFail:'Не удалось включить',never:'ещё не было',expOk:'Копия сохранена',impQ:'Текущие данные будут заменены данными из файла.',impNow:'Сейчас',impFile:'В файле',impYes:'Да, восстановить',impOk:'Данные восстановлены',impBad:'Это не файл резервной копии Barber',
inst:'Установите приложение на главный экран',instIos:'В Safari: кнопка «Поделиться» → «На экран „Домой“». Данные в браузере и в установленном приложении хранятся отдельно — работайте в установленном.',instAnd:'Меню Chrome ⋮ → «Установить приложение». Данные в браузере и в установленном приложении хранятся отдельно — работайте в установленном.',instBtn:'Установить',hide:'Скрыть',bkBar:'Пора сделать резервную копию',storeErr:'Не удалось сохранить данные',noCl:'Клиентов пока нет — добавьте нового ниже',emptyCli:'Клиентов пока нет. Нажмите «+» или запишите клиента из календаря.',dataInfo:'Данные хранятся только на этом телефоне.',
ago:n=>n<=0?'сегодня':n===1?'вчера':n+' дн. назад',
cnt:n=>{const a=n%10,b=n%100;return n+' '+(a===1&&b!==11?'клиент':a>=2&&a<=4&&(b<10||b>=20)?'клиента':'клиентов')},
visN:n=>{const a=n%10,b=n%100;return n+' '+(a===1&&b!==11?'визит':a>=2&&a<=4&&(b<10||b>=20)?'визита':'визитов')},
recsN:n=>{const a=n%10,b=n%100;return n+' '+(a===1&&b!==11?'запись':a>=2&&a<=4&&(b<10||b>=20)?'записи':'записей')},
waitS:n=>'Попробуйте через '+n+' сек'}
};
const WD={uz:['Yakshanba','Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba'],ru:['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота']};
const WS={uz:['Ya','Du','Se','Ch','Pa','Ju','Sh'],ru:['Вс','Пн','Вт','Ср','Чт','Пт','Сб']};
const MO={uz:['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']};
const MS={uz:['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'],ru:['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек']};
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={l:ic('<path d="M15 5l-7 7 7 7"/>'),r:ic('<path d="M9 5l7 7-7 7"/>'),arr:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),ok:ic('<path d="M4 12.5l5 5L20 6.5"/>'),plus:ic('<path d="M12 5v14M5 12h14"/>'),ph:ic('<path d="M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),tg:ic('<path d="M21 4L3 11l6 2 2 7 3-4 5 4 2-16zM9 13l9-6"/>'),lock:ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),face:ic('<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1M15 9v1M12 9v4h-1M9 16c2 1.5 4 1.5 6 0"/>'),bs:ic('<path d="M21 5H9l-6 7 6 7h12zM18 9l-6 6M12 9l6 6"/>'),search:ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),edit:ic('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>'),cal:ic('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),users:ic('<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M19 15c2 1 3 3 3 6"/>'),chart:ic('<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>'),gear:ic('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),sc:ic('<circle cx="6.5" cy="17.5" r="2.8"/><circle cx="17.5" cy="17.5" r="2.8"/><path d="M8.3 15.4L18.5 4M15.7 15.4L5.5 4"/>'),warn:ic('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>')};
const SCIS='<svg class="scis" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" aria-hidden="true"><circle cx="30" cy="94" r="14"/><circle cx="90" cy="94" r="14"/><path d="M38 82L100 12M82 82L20 12"/><circle cx="60" cy="57" r="3" fill="currentColor"/></svg>';

// ---------- утилиты ----------
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const add=(k,n)=>{const d=parse(k);d.setDate(d.getDate()+n);return key(d)};
const diff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const tm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const fmtN=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()};
const digits=p=>String(p||'').replace(/\D/g,'');
const DATE_RE=/^\d{4}-\d{2}-\d{2}$/;
let TODAY=key(new Date());

// телефон: 9 цифр → +998…; ссылка для звонка — только цифры
const normPhone=p=>{const s=String(p||'').trim();let d=digits(s);if(!d)return '';if(d.length===9)d='998'+d;
  if(d.length===12&&d.startsWith('998'))return `+998 ${d.slice(3,5)} ${d.slice(5,8)} ${d.slice(8,10)} ${d.slice(10)}`;return s};
const telNum=p=>{let d=digits(p);if(d.length===9)d='998'+d;return d.length>=11?'+'+d:d};

const ua=navigator.userAgent;
const isIOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isMobile=isIOS||/Android/i.test(ua);
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;

// ---------- данные ----------
const fresh=lang=>({v:1,nid:1,clients:[],recs:[],cfg:{lang,start:600,end:1260,step:30,off:[0],bio:false,bioId:null,pinHash:null,pinSalt:null,lastBk:null,since:TODAY}});
let D,cfg;
const use=d=>{D=d;cfg=d.cfg};
const t=k=>T[cfg.lang][k];

const DBN='barber',STORE='kv';let dbh=null,saveT=0,dirty=false,dv=0;
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function load(){
  try{dbh=await openDB();return await new Promise((res,rej)=>{const q=dbh.transaction(STORE).objectStore(STORE).get('state');q.onsuccess=()=>res(q.result||null);q.onerror=()=>rej(q.error)})}
  catch(e){dbh=null;try{return JSON.parse(localStorage.getItem('barber-state')||'null')}catch(_){return null}}
}
function flush(){
  clearTimeout(saveT);if(!dirty)return;dirty=false;
  const snap=JSON.parse(JSON.stringify(D));
  const fail=()=>toast(t('storeErr'));
  if(dbh){try{const tx=dbh.transaction(STORE,'readwrite');tx.objectStore(STORE).put(snap,'state');tx.onerror=tx.onabort=fail}catch(e){fail()}return}
  try{localStorage.setItem('barber-state',JSON.stringify(snap))}catch(e){fail()}
}
function save(){dv++;dirty=true;clearTimeout(saveT);saveT=setTimeout(flush,250)}
const newId=()=>D.nid++;

let S={tab:'cal',view:'day',date:TODAY,cid:null,cq:'',rp:'week',from:add(TODAY,-29),to:TODAY,sel:null,locked:true,pinMode:'unlock',pinBuf:'',pinNew:'',hid:0,fails:0,waitUntil:0,bioOk:false,instHide:false};

const cById=id=>D.clients.find(c=>c.id===id);
const dayRecs=k=>D.recs.filter(r=>r.date===k);
const sumA=l=>l.reduce((s,r)=>s+(r.st==='done'?r.amt:0),0);
const grid=()=>{const g=[];for(let m=cfg.start;m<cfg.end;m+=cfg.step)g.push(m);return g};
let infoC={dv:-1};
function infoMap(){
  if(infoC.dv===dv&&infoC.today===TODAY)return infoC.m;
  const m=new Map();D.clients.forEach(c=>m.set(c.id,{vis:0,sum:0,last:'',next:false}));
  D.recs.forEach(r=>{const f=m.get(r.cid);if(!f)return;
    if(r.st==='done'&&r.date<=TODAY){f.vis++;f.sum+=r.amt;if(r.date>f.last)f.last=r.date}
    if(r.st==='plan'&&r.date>=TODAY)f.next=true});
  infoC={dv,today:TODAY,m};return m;
}
const info=c=>infoMap().get(c.id)||{vis:0,sum:0,last:'',next:false};
const ini=n=>String(n).trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase()||'?';
const av=(c,cls='')=>`<span class="av a${c.id%3} ${cls}">${esc(ini(c.name))}</span>`;
const sorted=()=>D.clients.map(c=>[c,info(c)]).sort((a,b)=>(b[1].last||b[0].created||'').localeCompare(a[1].last||a[0].created||'')||a[0].name.localeCompare(b[0].name));
const nearestFree=()=>{const nm=nowMin();const m=grid().find(m=>m+cfg.step>nm&&!D.recs.some(r=>r.date===TODAY&&r.time===m));return m===undefined?null:m};
const wday=k=>WD[cfg.lang][parse(k).getDay()];
const dlong=k=>{const d=parse(k);return cfg.lang==='uz'?d.getDate()+'-'+MO.uz[d.getMonth()]:d.getDate()+' '+MO.ru[d.getMonth()]};
const dshort=k=>{const d=parse(k);return cfg.lang==='uz'?d.getDate()+'-'+MS.uz[d.getMonth()]:d.getDate()+' '+MS.ru[d.getMonth()]};
const monday=k=>add(k,-((parse(k).getDay()+6)%7));
const bkDays=()=>diff(cfg.lastBk||cfg.since||TODAY,TODAY);
const needBk=()=>D.recs.length>0&&bkDays()>=7;

function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),2200)}
function openSheet(h){$('#sh').innerHTML=h;$('#ov').classList.add('open');$('#sh').scrollTop=0}
function closeSheet(){$('#ov').classList.remove('open')}
const sheetOpen=()=>$('#ov').classList.contains('open');

// ---------- установка на главный экран ----------
let installEvt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if(D)render()});
function instCard(){
  if(standalone()||!isMobile)return '';
  return `<div class="sect"><div class="card tint"><h4>${t('inst')}</h4><p class="note" style="margin:0 0 10px">${isIOS?t('instIos'):t('instAnd')}</p><div class="ct">${installEvt?`<button class="btn pri" data-act="install">${t('instBtn')}</button>`:''}<button class="btn" data-act="insthide">${t('hide')}</button></div></div></div>`;
}

// ---------- календарь ----------
function cal(){
  const k=S.date,day=S.view==='day',h=new Date().getHours();
  const top=`<div class="top"><div class="greet"><span class="logo">${IC.sc}</span><div class="gtx"><small>${h<12?t('gm'):h<18?t('gd'):t('ge')}</small><b>${esc(day?wday(k)+', '+dlong(k):dshort(monday(k))+' – '+dshort(add(monday(k),6)))}</b></div><button class="rb" data-act="lock" aria-label="${t('lock')}">${IC.lock}</button></div>
  <div class="dnav"><button class="rb" data-act="prev" aria-label="←">${IC.l}</button><div class="seg"><button data-act="view" data-v="day" class="${day?'on':''}">${t('day')}</button><button data-act="view" data-v="week" class="${day?'':'on'}">${t('week')}</button></div><button class="rb" data-act="next" aria-label="→">${IC.r}</button></div>
  ${needBk()?`<button class="bkbar" data-act="gobk">${IC.warn}<span>${t('bkBar')}</span></button>`:''}${day?hero(k):''}</div>`;
  const tb=(day?k!==TODAY:monday(k)!==monday(TODAY))?`<button class="lnk" data-act="today">${t('today')}</button>`:'';
  const inst=S.instHide?'':instCard();
  if(!day)return top+inst+`<div class="sect"><div class="sth"><h3>${t('week')}</h3>${tb}</div><div class="card">${weekGrid(k)}</div></div>`;
  return top+inst+stats(k)+`<div class="sect"><div class="sth"><h3>${t('sched')}</h3>${tb}</div>${dayList(k)}</div>`;
}
function hero(k){
  const l=dayRecs(k).filter(r=>r.st==='plan').sort((a,b)=>a.time-b.time),nm=nowMin();
  const r=k===TODAY?l.find(x=>x.time+cfg.step>nm):l[0];
  if(!r){const s=sumA(dayRecs(k));return `<div class="hero"><span class="hl">${t('noNext')}</span><span class="hbig">${fmtN(s)}</span><span class="hdt">${t('sum')}<small>${t('earnedDay')}</small></span>${SCIS}</div>`}
  const c=cById(r.cid);
  return `<button class="hero" data-act="rec" data-id="${r.id}"><span class="hl">${k===TODAY?t('nextCl'):t('firstRec')}</span><span class="hbig">${tm(r.time)}</span><span class="hdt">${esc(c.name)}<small>${esc(c.phone)}</small></span><span class="harr">${IC.arr}</span>${SCIS}</button>`;
}
function stats(k){
  const l=dayRecs(k),dn=l.filter(r=>r.st==='done'),s=sumA(dn),a=dn.length?Math.round(s/dn.length/1000)*1000:0;
  return `<div class="sect"><div class="card tint"><div class="sth" style="margin-top:0"><h4>${t('dayTotal')}</h4><span class="pill">${k===TODAY?t('today'):esc(dshort(k))}</span></div><div class="st3"><div><small>${t('earned')}</small><b>${fmtN(s)}</b><i>${t('sum')}</i></div><div><small>${t('served')}</small><b>${dn.length}</b><i>${l.filter(r=>r.st==='plan').length} ${t('left')}</i></div><div><small>${t('avg')}</small><b>${a?fmtN(a):'—'}</b><i>${t('sum')}</i></div></div></div></div>`;
}
function dayList(k){
  const l=dayRecs(k),times=[...new Set([...grid(),...l.map(r=>r.time)])].sort((a,b)=>a-b),nm=k===TODAY?nowMin():-1;
  return (cfg.off.includes(parse(k).getDay())?`<div class="offb">${t('dayoff')}</div>`:'')+times.map((m,i)=>{
    const r=l.find(x=>x.time===m),nx=times[i+1]??m+cfg.step,now=nm>=m&&nm<nx,p=now?Math.round((nm-m)/(nx-m)*100):0;
    return `<div class="row${now?' now':''}${m%60?' half':''}" style="--p:${p}%"><div class="t">${tm(m)}</div>${r?recCard(r):`<button class="slot" data-act="new" data-t="${m}"><span>${t('freeSlot')}</span><i>${IC.plus}</i></button>`}</div>`;
  }).join('');
}
function recCard(r){
  const c=cById(r.cid);
  return `<button class="rec st-${r.st}" data-act="rec" data-id="${r.id}">${av(c)}<span class="tx"><b>${esc(c.name)}</b><small>${esc(c.phone)}</small></span><span class="pill p-${r.st}">${r.st==='done'?IC.ok+fmtN(r.amt):t(r.st)}</span></button>`;
}
function weekGrid(k){
  const m0=monday(k),m6=add(m0,6),days=[...Array(7)].map((_,i)=>add(m0,i)),wr=D.recs.filter(r=>r.date>=m0&&r.date<=m6);
  let h='<div class="wk"><div class="wh"></div>'+days.map(d=>{const c=wr.filter(r=>r.date===d).length;return `<button class="wh${d===TODAY?' td':''}" data-act="gday" data-d="${d}">${WS[cfg.lang][parse(d).getDay()]}<b>${parse(d).getDate()}</b><span>${c||'·'}</span></button>`}).join('');
  grid().forEach(m=>{h+=`<div class="wt">${m%60?'':tm(m)}</div>`+days.map(d=>{
    const r=wr.find(x=>x.date===d&&x.time>=m&&x.time<m+cfg.step),off=cfg.off.includes(parse(d).getDay());
    return `<button class="wc${off?' off':''}" data-act="${r?'rec':'wnew'}" data-id="${r?r.id:''}" data-d="${d}" data-t="${m}" aria-label="${d} ${tm(m)}">${r?`<i class="st-${r.st}">${esc(ini(cById(r.cid).name))}</i>`:''}</button>`}).join('')});
  return h+'</div>';
}

// ---------- окна (записи) ----------
function sheetNew(d,m){
  S.nd=d;S.nt=m;
  openSheet(`<h2>${t('newrec')}</h2><p class="sub">${esc(wday(d))}, ${esc(dlong(d))} · <b>${tm(m)}</b></p><label class="srch">${IC.search}<input id="q" placeholder="${t('search')}" autocomplete="off"></label><div class="card list" style="margin-top:10px" id="qres">${qres('')}</div><div class="nf"><h3>${t('newcl')}</h3><input class="in" id="nn" placeholder="${t('name')}" autocomplete="off"><input class="in" id="np" placeholder="+998 90 123 45 67" inputmode="tel" autocomplete="off"><button class="btn pri full" data-act="bookNew">${IC.plus}${t('add')}</button></div>`);
}
function qres(q){
  const qq=q.trim().toLowerCase(),qd=digits(q);
  if(!D.clients.length)return `<p class="empty">${t('noCl')}</p>`;
  const l=sorted().map(x=>x[0]).filter(c=>!qq||c.name.toLowerCase().includes(qq)||(qd.length>1&&digits(c.phone).includes(qd))).slice(0,5);
  return l.map(c=>`<button class="cl" data-act="book" data-cid="${c.id}">${av(c)}<span class="tx"><span class="nm">${esc(c.name)}</span><small>${esc(c.phone)}</small></span></button>`).join('')||`<p class="empty">${t('notfound')}</p>`;
}
function book(cid){
  if(D.recs.some(r=>r.date===S.nd&&r.time===S.nt)){toast(t('busy'));return}
  D.recs.push({id:newId(),cid,date:S.nd,time:S.nt,st:'plan',amt:0});save();
  closeSheet();S.date=S.nd;S.tab='cal';S.view='day';S.cid=null;render();toast(t('booked'));
}
function contact(c){
  if(!digits(c.phone))return '';
  const n=telNum(c.phone);
  return `<div class="ct"><a class="btn" href="tel:${n}">${IC.ph}${t('call')}</a><a class="btn" href="https://t.me/${n.startsWith('+')?n:'+'+n}" target="_blank" rel="noopener">${IC.tg}Telegram</a></div>`;
}
function sheetRec(id){
  const r=D.recs.find(x=>x.id===id);if(!r)return;const c=cById(r.cid);S.rid=id;
  let h=`<button class="rn" data-act="client" data-id="${c.id}">${av(c)}<span><b>${esc(c.name)}</b><small>${esc(c.phone)}</small></span>${IC.r}</button><p class="sub">${esc(wday(r.date))}, ${esc(dlong(r.date))} · <b>${tm(r.time)}</b> &nbsp;<span class="pill p-${r.st}">${t(r.st)}</span></p>${contact(c)}`;
  if(r.st!=='noshow')h+=`<label class="lb" for="amt">${t('amount')}</label><div class="amt"><input class="in" id="amt" inputmode="numeric" placeholder="0" autocomplete="off" value="${r.amt?fmtN(r.amt):''}"><span>${t('sum')}</span></div><button class="btn pri full" data-act="done">${IC.ok}${r.st==='done'?t('save'):t('done')}</button>`;
  h+=`<div class="acts" id="acts">${r.st==='plan'?`<button class="btn" data-act="noshow">${t('noshow')}</button><button class="btn" data-act="move">${t('move')}</button>`:`<button class="btn" data-act="toplan">${t('toplan')}</button>`}<button class="btn red" data-act="del">${t('del')}</button></div>`;
  openSheet(h);
}
function freeSlots(d,r,act){
  const nm=nowMin();
  const l=grid().filter(m=>!D.recs.some(x=>x.date===d&&x.time===m&&x.id!==r.id)&&(d!==TODAY||m+cfg.step>nm));
  return l.map(m=>`<button class="fsb${d===r.date&&m===r.time?' on':''}" data-act="${act}" data-t="${m}">${tm(m)}</button>`).join('')||`<p class="empty" style="grid-column:1/-1">${t('noFree')}</p>`;
}
function slotSheet(title,sub,d,r,act){
  S.slotAct=act;S.slotR=r;
  openSheet(`<h2>${title}</h2><p class="sub">${sub}</p><label class="lb" for="sd">${t('date')}</label><input type="date" class="in" id="sd" value="${d}"><h3>${t('freeT')}</h3><div class="fs" id="fs">${freeSlots(d,r,act)}</div><button class="btn full" data-act="${act==='mvto'?'recback':'close'}">${t('back')}</button>`);
}
function clForm(c){
  const e=!!c;
  openSheet(`<h2>${e?t('editcl'):t('newcl')}</h2><label class="lb" for="fn">${t('name')}</label><input class="in" id="fn" value="${e?esc(c.name):''}" autocomplete="off"><label class="lb" for="fp">${t('phone')}</label><input class="in" id="fp" inputmode="tel" placeholder="+998 90 123 45 67" value="${e?esc(c.phone):''}" autocomplete="off">${e?'':`<label class="lb" for="fo">${t('note')}</label><textarea class="in ta" id="fo" placeholder="${t('notePh')}"></textarea>`}<div class="acts" id="acts" style="margin-top:16px"><button class="btn pri" data-act="savecl">${t('save')}</button>${e?`<button class="btn red" data-act="delcl">${t('delcl')}</button>`:`<button class="btn" data-act="close">${t('cancel')}</button>`}</div>`);
}

// ---------- клиенты ----------
function cli(){
  if(S.cid&&cById(S.cid))return card(S.cid);
  return `<div class="ptop"><h1>${t('cli')}</h1><span class="pill" style="box-shadow:var(--sh)">${t('cnt')(D.clients.length)}</span></div><div class="srow"><label class="srch">${IC.search}<input id="cq" placeholder="${t('search')}" value="${esc(S.cq)}" autocomplete="off"></label><button class="rb dark" data-act="addcl" aria-label="${t('newcl')}">${IC.plus}</button></div><div class="sect"><div class="card list" id="clist">${clist()}</div></div>`;
}
function clist(){
  if(!D.clients.length)return `<p class="empty">${t('emptyCli')}</p>`;
  const qq=S.cq.trim().toLowerCase(),qd=digits(S.cq);
  const l=sorted().filter(([c])=>!qq||c.name.toLowerCase().includes(qq)||(qd.length>1&&digits(c.phone).includes(qd)));
  return l.map(([c,f])=>`<button class="cl" data-act="client" data-id="${c.id}">${av(c)}<span class="tx"><span class="nm">${esc(c.name)}</span><small>${esc(c.phone)}</small></span><span class="r"><b>${fmtN(f.sum)}</b>${f.last?esc(t('ago')(diff(f.last,TODAY))):'—'}</span></button>`).join('')||`<p class="empty">${t('notfound')}</p>`;
}
function card(id){
  const c=cById(id),f=info(c),y=parse(TODAY).getFullYear(),nf=nearestFree(),has=!!digits(c.phone),n=telNum(c.phone);
  const hist=D.recs.filter(r=>r.cid===id).sort((a,b)=>(b.date+pad(b.time)).localeCompare(a.date+pad(a.time))).slice(0,20);
  return `<div class="cp-top"><div class="hrow"><button class="rb" data-act="clback" aria-label="${t('back')}">${IC.l}</button><button class="rb" data-act="editcl" aria-label="${t('edit')}">${IC.edit}</button></div>${av(c,'xl')}</div>
  <div class="cp-body"><h1>${esc(c.name)}</h1><p class="ph">${esc(c.phone)||'&nbsp;'}</p><div class="meta"><span>${esc(t('visN')(f.vis))}</span><span>${fmtN(f.sum)} ${t('sum')}</span>${f.last?`<span>${esc(t('ago')(diff(f.last,TODAY)))}</span>`:''}</div>
  <div class="icons">${has?`<a class="ico" href="tel:${n}"><span>${IC.ph}</span>${t('call')}</a><a class="ico" href="https://t.me/${n.startsWith('+')?n:'+'+n}" target="_blank" rel="noopener"><span>${IC.tg}</span>Telegram</a>`:''}<button class="ico" data-act="bookcl"><span>${IC.cal}</span>${t('add')}</button><button class="ico" data-act="editcl"><span>${IC.edit}</span>${t('edit')}</button></div>
  <div class="cp-sec"><h3>${t('note')}</h3><textarea class="in ta" id="note" placeholder="${t('notePh')}">${esc(c.note)}</textarea></div>
  <div class="cp-sec"><h3>${t('hist')}</h3><div class="card list">${hist.map(r=>`<button class="hi" data-act="rec" data-id="${r.id}"><span>${WS[cfg.lang][parse(r.date).getDay()]}, ${esc(dshort(r.date))}${parse(r.date).getFullYear()!==y?' '+parse(r.date).getFullYear():''} · ${tm(r.time)}</span><span class="${r.st}">${r.st==='done'?fmtN(r.amt):t(r.st)}</span></button>`).join('')||`<p class="empty">${t('nobody')}</p>`}</div></div>
  <button class="cta" data-act="bookcl"><span><b>${t('bookCl')}</b><small>${t('nearest')}: ${nf===null?t('none'):tm(nf)}</small></span><i>${IC.arr}</i></button></div>`;
}

// ---------- отчёты ----------
function rep(){
  let from,to;const td=parse(TODAY);
  if(S.rp==='week'){from=monday(TODAY);to=add(from,6)}
  else if(S.rp==='month'){from=key(new Date(td.getFullYear(),td.getMonth(),1));to=key(new Date(td.getFullYear(),td.getMonth()+1,0))}
  else{from=S.from;to=S.to;if(from>to)[from,to]=[to,from];if(diff(from,to)>120)from=add(to,-120)}
  const eff=to>TODAY?TODAY:to,len=Math.max(1,diff(from,eff)+1),pf=add(from,-len),pt=add(from,-1);
  const inR=(r,a,b)=>r.date>=a&&r.date<=b;
  const cur=D.recs.filter(r=>inR(r,from,eff)),done=cur.filter(r=>r.st==='done'),rev=sumA(done),prev=sumA(D.recs.filter(r=>inR(r,pf,pt)));
  const dl=prev?Math.round((rev-prev)/prev*100):null;
  const days=[];for(let k=from;k<=to;k=add(k,1))days.push(k);
  const vals=days.map(k=>sumA(done.filter(r=>r.date===k))),mx=Math.max(1,...vals);
  const sel=days.includes(S.sel)?S.sel:days.includes(TODAY)?TODAY:days[days.length-1];
  const si=days.indexOf(sel),sc=done.filter(r=>r.date===sel).length;
  const by={};done.forEach(r=>{by[r.cid]=(by[r.cid]||0)+r.amt});
  const top=Object.entries(by).filter(([id])=>cById(+id)).sort((a,b)=>b[1]-a[1]).slice(0,5),tmx=top.length?top[0][1]:1;
  const lost=D.clients.map(c=>[c,info(c)]).filter(([c,f])=>f.last&&diff(f.last,TODAY)>45&&!f.next).sort((a,b)=>a[1].last.localeCompare(b[1].last));
  const lbl=(k,i)=>days.length<=7?WS[cfg.lang][parse(k).getDay()]:(parse(k).getDate()===1||i%5===0?parse(k).getDate():'');
  return `<div class="dtop"><div class="hrow"><h1>${t('rep')}</h1><span class="dpill">${esc(dshort(from))} – ${esc(dshort(to))}</span></div><div class="seg">${[['week',t('week')],['month',t('month')],['custom',t('period')]].map(([v,n])=>`<button data-act="rp" data-v="${v}" class="${S.rp===v?'on':''}">${n}</button>`).join('')}</div>${S.rp==='custom'?`<div class="dates"><input type="date" class="in" id="rfrom" value="${S.from}" aria-label="from"><input type="date" class="in" id="rto" value="${S.to}" aria-label="to"></div>`:''}
  <div class="big">${fmtN(rev)}<small>${t('sum')}</small></div><span class="delta">${dl===null?t('revenue'):`${dl>=0?'+':''}${dl}% ${t('vs')}`}</span></div>
  <div class="sect"><div class="card tint st3"><div><small>${t('served')}</small><b>${done.length}</b></div><div><small>${t('avg')}</small><b>${done.length?fmtN(Math.round(rev/done.length/1000)*1000):'—'}</b></div><div><small>${t('noshow')}</small><b>${cur.filter(r=>r.st==='noshow').length}</b></div></div></div>
  <div class="sect"><div class="card"><h4>${t('bydays')}</h4><p class="selday">${esc(wday(sel))}, ${esc(dlong(sel))}: <b>${fmtN(vals[si]||0)} ${t('sum')}</b> · ${esc(t('cnt')(sc))}</p>
  <div class="bars">${days.map((k,i)=>`<button class="bar${k===sel?' sel':''}${k>TODAY?' fut':''}" data-act="bsel" data-d="${k}" aria-label="${k}"><i style="height:${Math.max(3,Math.round(vals[i]/mx*100))}%"></i></button>`).join('')}</div><div class="bl">${days.map((k,i)=>`<span>${lbl(k,i)}</span>`).join('')}</div></div></div>
  <div class="sect"><div class="card"><h4>${t('top')}</h4>${top.map(([id,s])=>{const c=cById(+id);return `<button class="tr" data-act="client" data-id="${c.id}"><span>${esc(c.name)}</span><span>${fmtN(s)}</span><span class="meter"><i style="width:${Math.round(s/tmx*100)}%"></i></span></button>`}).join('')||`<p class="empty">${t('noData')}</p>`}</div></div>
  <div class="sect"><div class="card"><h4>${t('lost')}</h4><p class="note">${t('lostSub')}</p>${lost.map(([c,f])=>`<div class="lost">${av(c)}<span class="tx"><b>${esc(c.name)}</b><small>${esc(t('ago')(diff(f.last,TODAY)))}</small></span>${digits(c.phone)?`<a class="rb" href="tel:${telNum(c.phone)}" aria-label="${t('call')}">${IC.ph}</a>`:''}</div>`).join('')||`<p class="empty">${t('nobody')}</p>`}</div></div>`;
}

// ---------- настройки ----------
function sett(){
  const hrs=(a,b,v,id)=>`<select class="sel" id="${id}" aria-label="${id}">`+Array.from({length:b-a+1},(_,i)=>a+i).map(h=>`<option value="${h*60}"${h*60===v?' selected':''}>${pad(h)}:00</option>`).join('')+'</select>';
  const bd=bkDays(),warn=needBk();
  return `<div class="ptop"><h1>${t('set')}</h1></div>
  <div class="sect"><div class="card"><div class="it"><span>${t('lang')}</span><div class="seg"><button data-act="lang" data-l="uz" class="${cfg.lang==='uz'?'on':''}">O‘zbekcha</button><button data-act="lang" data-l="ru" class="${cfg.lang==='ru'?'on':''}">Русский</button></div></div></div></div>
  <div class="sect"><div class="card"><div class="it"><span>${t('hours')}</span><span class="hh">${hrs(5,12,cfg.start,'hs')} – ${hrs(15,24,cfg.end,'he')}</span></div>
  <div class="it col"><span>${t('daysoff')}</span><div class="dch">${[1,2,3,4,5,6,0].map(i=>`<button data-act="off" data-i="${i}" class="${cfg.off.includes(i)?'on':''}" aria-pressed="${cfg.off.includes(i)}">${WS[cfg.lang][i]}</button>`).join('')}</div></div>
  <div class="it"><span>${t('step')}</span><div class="seg">${[30,60].map(s=>`<button data-act="step" data-s="${s}" class="${cfg.step===s?'on':''}">${s} ${t('min')}</button>`).join('')}</div></div></div></div>
  <div class="sect"><div class="card"><h4>${t('pin')}</h4><button class="it lnkr" data-act="chpin"><span>${t('chpin')}</span>${IC.r}</button><div class="it"><span>${t('bio')}</span><button class="sw${cfg.bio?' on':''}" data-act="bio" role="switch" aria-checked="${cfg.bio}" aria-label="${t('bio')}"></button></div><button class="it lnkr" data-act="lock"><span>${t('lock')}</span>${IC.lock}</button></div></div>
  <div class="sect" id="bk"><div class="card"><h4>${t('bk')}</h4><div class="it"><span>${t('lastbk')}</span><b class="${warn?'warn':''}">${cfg.lastBk?esc(t('ago')(bd)):t('never')}</b></div>${warn?`<p class="warnp">${t('bkWarn')}</p>`:''}<div class="bkb"><button class="btn" data-act="exp">${t('exp')}</button><label class="btn" for="impf">${t('imp')}</label><input type="file" id="impf" accept=".json,application/json,text/plain" hidden></div></div></div>
  ${instCard()}
  <p class="ver">${t('dataInfo')}<br>Barber ${VER}</p>`;
}

// ---------- резервная копия ----------
function exportData(){
  const data={app:'barber',v:1,exported:new Date().toISOString(),clients:D.clients,recs:D.recs,cfg:{start:cfg.start,end:cfg.end,step:cfg.step,off:cfg.off}};
  const name='barber-'+TODAY+'.json',file=new File([JSON.stringify(data)],name,{type:'application/json'});
  const ok=()=>{cfg.lastBk=TODAY;save();render();toast(t('expOk'))};
  const download=()=>{const u=URL.createObjectURL(file),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);ok()};
  let can=false;try{can=isMobile&&!!navigator.canShare&&navigator.canShare({files:[file]})}catch(e){}
  if(can)navigator.share({files:[file],title:name}).then(ok).catch(e=>{if(e&&e.name!=='AbortError')download()});
  else download();
}
function sanitize(d){
  if(!d||d.app!=='barber'||!Array.isArray(d.clients)||!Array.isArray(d.recs))return null;
  const clients=d.clients.filter(c=>c&&Number.isInteger(c.id)&&typeof c.name==='string').map(c=>({id:c.id,name:c.name.slice(0,200),phone:String(c.phone||'').slice(0,40),note:String(c.note||'').slice(0,2000),created:DATE_RE.test(c.created)?c.created:''}));
  const ids=new Set(clients.map(c=>c.id));
  const recs=d.recs.filter(r=>r&&Number.isInteger(r.id)&&ids.has(r.cid)&&DATE_RE.test(r.date)&&Number.isInteger(r.time)&&r.time>=0&&r.time<1440&&['plan','done','noshow'].includes(r.st)).map(r=>({id:r.id,cid:r.cid,date:r.date,time:r.time,st:r.st,amt:r.st==='done'?Math.max(0,Math.round(+r.amt||0)):0}));
  const c=d.cfg||{};
  return {clients,recs,cfg:{start:Number.isInteger(c.start)?c.start:cfg.start,end:Number.isInteger(c.end)?c.end:cfg.end,step:c.step===60?60:30,off:Array.isArray(c.off)?c.off.filter(i=>Number.isInteger(i)&&i>=0&&i<7):cfg.off}};
}
function importFile(f){
  const rd=new FileReader();
  rd.onload=()=>{let d=null;try{d=sanitize(JSON.parse(rd.result))}catch(e){}
    if(!d){toast(t('impBad'));return}
    S.imp=d;
    openSheet(`<h2>${t('imp')}</h2><p class="sub">${t('impQ')}</p><div class="card"><div class="it"><span>${t('impNow')}</span><b>${esc(t('cnt')(D.clients.length))} · ${esc(t('recsN')(D.recs.length))}</b></div><div class="it"><span>${t('impFile')}</span><b>${esc(t('cnt')(d.clients.length))} · ${esc(t('recsN')(d.recs.length))}</b></div></div><div class="acts"><button class="btn redf" data-act="impyes">${t('impYes')}</button><button class="btn" data-act="close">${t('cancel')}</button></div>`)};
  rd.onerror=()=>toast(t('impBad'));
  rd.readAsText(f);
}
function applyImport(){
  const d=S.imp;if(!d)return;
  D.clients=d.clients;D.recs=d.recs;Object.assign(cfg,d.cfg);
  D.nid=Math.max(0,...d.clients.map(c=>c.id),...d.recs.map(r=>r.id))+1;
  S.imp=null;S.cid=null;S.tab='cal';S.date=TODAY;save();closeSheet();render();toast(t('impOk'));
}

// ---------- PIN и биометрия ----------
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const rand=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
async function hashPin(pin,salt){
  const data=new TextEncoder().encode(salt+':'+pin);
  if(crypto.subtle)return hex(await crypto.subtle.digest('SHA-256',data));
  let h=2166136261;for(const x of data){h^=x;h=Math.imul(h,16777619)>>>0}return 'f'+h.toString(16);
}
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function bioEnable(){
  if(!S.bioOk){toast(t('bioNo'));return}
  navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Barber'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'barber',displayName:'Barber'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000,attestation:'none'}})
    .then(c=>{cfg.bio=true;cfg.bioId=b64(c.rawId);save();render()}).catch(()=>toast(t('bioFail')));
}
function bioUnlock(){
  if(!cfg.bio||!cfg.bioId||!S.bioOk)return;
  navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:unb64(cfg.bioId),transports:['internal']}],userVerification:'required',timeout:60000}})
    .then(()=>unlock()).catch(()=>{});
}
function unlock(){S.locked=false;S.pinBuf='';S.fails=0;render()}
function lockNow(){closeSheet();S.locked=true;S.pinMode=cfg.pinHash?'unlock':'set';S.pinBuf='';S.pinNew='';drawLock()}

function lockHTML(){
  const logo=`<span class="logo">${IC.sc}</span>`;
  if(S.pinMode==='wipe')return logo+`<div class="warnbox"><div class="brand" style="font-size:22px;margin-bottom:8px">${t('forgot')}</div><p>${t('wipeP')}</p><button class="btn redf" data-act="wipeyes">${t('wipeYes')}</button><button class="btn" data-act="wipeback">${t('back')}</button></div>`;
  const first=S.pinMode==='set',setting=first||S.pinMode==='change';
  const title=setting?(S.pinNew?t('again'):first?t('setpin'):t('newpin')):t('enter');
  const langSeg=first?`<div class="seg"><button data-act="lang" data-l="uz" class="${cfg.lang==='uz'?'on':''}">O‘zbekcha</button><button data-act="lang" data-l="ru" class="${cfg.lang==='ru'?'on':''}">Русский</button></div>`:'';
  const left=S.pinMode==='change'?`<button class="gh" data-act="pincancel"><small>${t('cancel')}</small></button>`
    :S.pinMode==='unlock'&&cfg.bio&&cfg.bioId&&S.bioOk?`<button class="gh" data-act="bioun" aria-label="Face ID">${IC.face}</button>`:'<span></span>';
  return langSeg+logo+`<div class="brand">Barber</div><p class="lt" id="lt">${title}</p><div class="dots" id="dots">${[0,1,2,3].map(i=>`<i class="${i<S.pinBuf.length?'f':''}"></i>`).join('')}</div><div class="kp">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-act="k" data-k="${n}">${n}</button>`).join('')}${left}<button data-act="k" data-k="0">0</button><button class="gh" data-act="bs" aria-label="⌫">${IC.bs}</button></div>`
    +(S.pinMode==='unlock'?`<button class="forgot" data-act="forgot">${t('forgot')}</button>`:first?`<p class="forgot">${t('dataInfo')}</p>`:'');
}
function pinKey(k){
  if(S.pinMode==='wipe'||S.pinBuf.length>=4||S.checking)return;
  const w=Math.ceil((S.waitUntil-Date.now())/1000);
  if(w>0){const l=$('#lt');l.textContent=t('waitS')(w);l.classList.add('err');return}
  S.pinBuf+=k;drawLock();if(S.pinBuf.length===4){S.checking=true;setTimeout(()=>pinCheck().finally(()=>{S.checking=false}),120)}
}
function pinFail(msg){S.pinBuf='';drawLock();const l=$('#lt');l.textContent=msg;l.classList.add('err');$('#dots').classList.add('shake')}
async function pinCheck(){
  const b=S.pinBuf;
  if(S.pinMode==='unlock'){
    if(await hashPin(b,cfg.pinSalt)===cfg.pinHash){unlock();return}
    S.fails++;const w=S.fails%5===0;if(w)S.waitUntil=Date.now()+30000;
    pinFail(w?t('waitS')(30):t('wrong'));return;
  }
  if(!S.pinNew){S.pinNew=b;S.pinBuf='';drawLock();return}
  if(b!==S.pinNew){S.pinNew='';pinFail(t('mismatch'));return}
  const first=S.pinMode==='set';
  cfg.pinSalt=rand(16);cfg.pinHash=await hashPin(b,cfg.pinSalt);save();flush();
  S.pinNew='';S.pinMode='unlock';unlock();toast(first?t('pinset'):t('pinok'));
  if(first&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
}
function drawLock(){const l=$('#lock');l.classList.toggle('on',S.locked);if(S.locked)l.innerHTML=lockHTML();else l.innerHTML=''}

// ---------- отрисовка ----------
let lastV='';
function render(){
  document.documentElement.lang=cfg.lang;
  const scr=$('#scr'),v=S.tab+S.view+S.date+S.cid+S.rp,top=scr.scrollTop;
  scr.innerHTML=S.tab==='cal'?cal():S.tab==='clients'?cli():S.tab==='rep'?rep():sett();
  if(v===lastV)scr.scrollTop=top;
  else{scr.scrollTop=0;const n=scr.querySelector('.row.now');if(n)scr.scrollTop=Math.max(0,n.getBoundingClientRect().top-scr.getBoundingClientRect().top-scr.clientHeight/3)}
  lastV=v;
  $('#tabs').innerHTML=[['cal',IC.cal,'cal'],['clients',IC.users,'cli'],['rep',IC.chart,'rep'],['set',IC.gear,'set']].map(([id,i,l])=>`<button class="tab${S.tab===id?' on':''}" data-act="tab" data-tab="${id}" aria-label="${t(l)}">${i}<span>${t(l)}</span></button>`).join('');
  drawLock();
}

// ---------- события ----------
document.addEventListener('click',e=>{
  if(!D)return;
  if(e.target.id==='ov'){closeSheet();return}
  const b=e.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act,r=D.recs.find(x=>x.id===S.rid);
  if(S.locked&&!['k','bs','bioun','pincancel','forgot','wipeyes','wipeback','lang'].includes(a))return;
  switch(a){
    case 'tab':S.tab=b.dataset.tab;S.cid=null;render();break;
    case 'prev':case 'next':S.date=add(S.date,(a==='prev'?-1:1)*(S.view==='day'?1:7));render();break;
    case 'today':S.date=TODAY;render();break;
    case 'view':S.view=b.dataset.v;render();break;
    case 'gday':S.date=b.dataset.d;S.view='day';render();break;
    case 'gobk':S.tab='set';S.cid=null;render();const bk=$('#bk');if(bk)bk.scrollIntoView({block:'center'});break;
    case 'new':sheetNew(S.date,+b.dataset.t);break;
    case 'wnew':sheetNew(b.dataset.d,+b.dataset.t);break;
    case 'rec':sheetRec(+b.dataset.id);break;
    case 'book':book(+b.dataset.cid);break;
    case 'bookNew':{const n=$('#nn').value.trim();if(!n){toast(t('needName'));$('#nn').focus();break}
      if(D.recs.some(x=>x.date===S.nd&&x.time===S.nt)){toast(t('busy'));break}
      const c={id:newId(),name:n,phone:normPhone($('#np').value),note:'',created:TODAY};D.clients.push(c);book(c.id);break}
    case 'done':{if(!r)break;const v=+digits($('#amt').value);if(!v){toast(t('needAmt'));$('#amt').focus();break}r.st='done';r.amt=v;save();closeSheet();render();toast(t('savedT'));break}
    case 'noshow':if(!r)break;r.st='noshow';r.amt=0;save();closeSheet();render();break;
    case 'toplan':if(!r)break;r.st='plan';r.amt=0;save();closeSheet();render();break;
    case 'move':if(!r)break;slotSheet(t('move'),`${esc(cById(r.cid).name)} · <b>${tm(r.time)}</b>`,r.date,r,'mvto');break;
    case 'mvto':{if(!r)break;const d=$('#sd').value||r.date,m=+b.dataset.t;if(D.recs.some(x=>x.id!==r.id&&x.date===d&&x.time===m)){toast(t('busy'));break}
      r.date=d;r.time=m;save();closeSheet();S.date=r.date;S.tab='cal';S.view='day';S.cid=null;render();toast(t('moved'));break}
    case 'bookcl':{const c=cById(S.cid);if(c)slotSheet(t('bookCl'),esc(c.name),TODAY,{id:-1,date:'',time:-1},'bkto');break}
    case 'bkto':S.nd=$('#sd').value||TODAY;S.nt=+b.dataset.t;book(S.cid);break;
    case 'recback':sheetRec(S.rid);break;
    case 'del':$('#acts').innerHTML=`<p>${t('delq')}</p><button class="btn redf" data-act="delyes">${t('yesdel')}</button><button class="btn" data-act="recback">${t('cancel')}</button>`;break;
    case 'delyes':if(r){D.recs.splice(D.recs.indexOf(r),1);save()}closeSheet();render();toast(t('deleted'));break;
    case 'client':S.tab='clients';S.cid=+b.dataset.id;closeSheet();render();break;
    case 'clback':S.cid=null;render();break;
    case 'addcl':S.editing=null;clForm(null);break;
    case 'editcl':S.editing=S.cid;clForm(cById(S.cid));break;
    case 'savecl':{const n=$('#fn').value.trim();if(!n){toast(t('needName'));$('#fn').focus();break}
      let c=S.editing&&cById(S.editing);
      if(c){c.name=n;c.phone=normPhone($('#fp').value)}
      else{c={id:newId(),name:n,phone:normPhone($('#fp').value),note:$('#fo').value.trim(),created:TODAY};D.clients.push(c)}
      save();S.tab='clients';S.cid=c.id;closeSheet();render();toast(t('savedT'));break}
    case 'delcl':$('#acts').innerHTML=`<p>${t('delclq')}</p><button class="btn redf" data-act="delclyes">${t('yesdel')}</button><button class="btn" data-act="close">${t('cancel')}</button>`;break;
    case 'delclyes':{const id=S.editing;D.recs=D.recs.filter(x=>x.cid!==id);D.clients=D.clients.filter(c=>c.id!==id);save();S.cid=null;closeSheet();render();toast(t('deleted'));break}
    case 'close':closeSheet();break;
    case 'rp':S.rp=b.dataset.v;S.sel=null;render();break;
    case 'bsel':S.sel=b.dataset.d;render();break;
    case 'lang':cfg.lang=b.dataset.l;save();render();break;
    case 'off':{const i=+b.dataset.i,p=cfg.off.indexOf(i);p<0?cfg.off.push(i):cfg.off.splice(p,1);save();render();break}
    case 'step':cfg.step=+b.dataset.s;save();render();break;
    case 'bio':if(cfg.bio){cfg.bio=false;cfg.bioId=null;save();render()}else bioEnable();break;
    case 'chpin':closeSheet();S.locked=true;S.pinMode='change';S.pinBuf='';S.pinNew='';drawLock();break;
    case 'lock':lockNow();break;
    case 'pincancel':S.locked=false;S.pinMode='unlock';S.pinBuf='';S.pinNew='';drawLock();break;
    case 'bioun':bioUnlock();break;
    case 'k':pinKey(b.dataset.k);break;
    case 'bs':S.pinBuf=S.pinBuf.slice(0,-1);drawLock();break;
    case 'forgot':S.pinMode='wipe';drawLock();break;
    case 'wipeback':S.pinMode='unlock';S.pinBuf='';drawLock();break;
    case 'wipeyes':{const lang=cfg.lang;use(fresh(lang));save();flush();S.tab='cal';S.cid=null;S.date=TODAY;S.pinMode='set';S.pinBuf='';S.pinNew='';S.fails=0;S.waitUntil=0;render();break}
    case 'exp':exportData();break;
    case 'impyes':applyImport();break;
    case 'install':if(installEvt){installEvt.prompt();installEvt.userChoice.finally(()=>{installEvt=null;render()})}break;
    case 'insthide':S.instHide=true;render();break;
  }
});
document.addEventListener('input',e=>{
  if(!D)return;
  const id=e.target.id,v=e.target.value;
  if(id==='q'){$('#qres').innerHTML=qres(v);if(/\d/.test(v))$('#np').value=v;else $('#nn').value=v}
  else if(id==='cq'){S.cq=v;$('#clist').innerHTML=clist()}
  else if(id==='amt'){const d=digits(v).slice(0,9);e.target.value=d?fmtN(+d):''}
  else if(id==='note'){const c=cById(S.cid);if(c){c.note=v;save()}}
});
document.addEventListener('change',e=>{
  if(!D)return;
  const id=e.target.id,v=e.target.value;
  if(id==='hs'||id==='he'){const s=+$('#hs').value,en=+$('#he').value;if(s<en){cfg.start=s;cfg.end=en;save()}render()}
  else if(id==='sd'&&v){$('#fs').innerHTML=freeSlots(v,S.slotR,S.slotAct)}
  else if((id==='rfrom'||id==='rto')&&v){S[id==='rfrom'?'from':'to']=v;S.sel=null;render()}
  else if(id==='impf'){const f=e.target.files&&e.target.files[0];e.target.value='';if(f)importFile(f)}
});
document.addEventListener('keydown',e=>{
  if(!D)return;
  if(S.locked){if(/^\d$/.test(e.key))pinKey(e.key);else if(e.key==='Backspace'){S.pinBuf=S.pinBuf.slice(0,-1);drawLock()}return}
  if(e.key==='Escape')closeSheet();
});
// запрет масштабирования пальцами (iOS Safari игнорирует user-scalable=no)
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1||(e.scale!==undefined&&e.scale!==1))e.preventDefault()},{passive:false});
let tx=0,ty=0;const scrEl=$('#scr');
scrEl.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
scrEl.addEventListener('touchend',e=>{if(!D||S.locked||S.tab!=='cal')return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){S.date=add(S.date,(dx<0?1:-1)*(S.view==='day'?1:7));render()}},{passive:true});
document.addEventListener('visibilitychange',()=>{
  if(!D)return;
  if(document.hidden){S.hid=Date.now();flush();return}
  if(S.hid&&Date.now()-S.hid>5*60e3&&cfg.pinHash&&!S.locked)lockNow();
  tick();
});
window.addEventListener('pagehide',()=>{if(D)flush()});

// смена дня в полночь и движение линии «сейчас»
function tick(){
  if(!D)return;
  const k=key(new Date());
  if(k!==TODAY){const old=TODAY;TODAY=k;if(S.date===old)S.date=k;if(!S.locked&&!sheetOpen())render();return}
  if(!S.locked&&!sheetOpen()&&S.tab==='cal'&&S.view==='day'&&S.date===TODAY)render();
}
setInterval(tick,30000);

// ---------- старт ----------
(async()=>{
  const d=await load();
  const lang=(navigator.language||'').toLowerCase().startsWith('uz')?'uz':'ru';
  if(d&&Array.isArray(d.clients)&&Array.isArray(d.recs)){const f=fresh(lang);d.cfg=Object.assign(f.cfg,d.cfg||{});if(!Number.isInteger(d.nid))d.nid=Math.max(0,...d.clients.map(c=>c.id),...d.recs.map(r=>r.id))+1;use(d)}
  else{use(fresh(lang));save()}
  S.pinMode=cfg.pinHash?'unlock':'set';
  render();
  try{S.bioOk=!!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){S.bioOk=false}
  if(S.locked)drawLock();
})();
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
