'use strict';
// Barber — журнал записей одного барбера. Данные хранятся только на телефоне (IndexedDB).
(() => {
const VER = '1.5';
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
Object.assign(T.ru,{toCal:'В календарь',inCal:'В календаре ✓',calMoved:'Время изменилось — обновить в календаре',calApple:'Добавить в Календарь',calGoogle:'Google Календарь',calFile:'Скачать файл .ics',calNote:m=>`Напоминание придёт за ${m} мин — даже когда приложение закрыто.`,calNoteA:m=>`Google Календарь напомнит по своим настройкам (обычно за 30 мин). В файле .ics напоминание — за ${m} мин.`,calN:n=>`Будущих записей: ${n}`,calNone:'Новых будущих записей нет',remT:'Напоминания',remBefore:'Напомнить за, мин',calAll:'Новые записи — в календарь',calAllSub:n=>n?`Ещё не добавлено: ${n}`:'Все будущие записи уже в календаре',exitQ:'Нажмите «Назад» ещё раз, чтобы выйти',theme:'Тема',thDark:'Тёмная',thLight:'Светлая',unm:'Не отмечено',undo:'Отменить',lv_far:'Обзор',lv_mid:'Имена',lv_close:'Детали',swapQ:'Поменять местами?',swap:'Поменять',swapped:'Поменяли местами',offS:'Выходной',zin:'Крупнее',zout:'Мельче'});
Object.assign(T.uz,{toCal:'Kalendarga',inCal:'Kalendarda ✓',calMoved:'Vaqt o‘zgardi — kalendarda yangilash',calApple:'Kalendarga qo‘shish',calGoogle:'Google Kalendar',calFile:'.ics faylni yuklab olish',calNote:m=>`Eslatma ${m} daqiqa oldin keladi — ilova yopiq bo‘lsa ham.`,calNoteA:m=>`Google Kalendar o‘z sozlamasi bo‘yicha eslatadi (odatda 30 daqiqa oldin). .ics faylda eslatma — ${m} daqiqa oldin.`,calN:n=>`Kelgusi yozuvlar: ${n}`,calNone:'Yangi kelgusi yozuvlar yo‘q',remT:'Eslatmalar',remBefore:'Oldindan, daqiqa',calAll:'Yangi yozuvlarni kalendarga',calAllSub:n=>n?`Hali qo‘shilmagan: ${n}`:'Barcha kelgusi yozuvlar kalendarda',exitQ:'Chiqish uchun «Orqaga»ni yana bosing',theme:'Mavzu',thDark:'Qorong‘i',thLight:'Yorug‘',unm:'Belgilanmagan',undo:'Qaytarish',lv_far:'Umumiy',lv_mid:'Ismlar',lv_close:'Batafsil',swapQ:'Almashtiraymi?',swap:'Almashtirish',swapped:'Almashtirildi',offS:'Dam olish',zin:'Kattaroq',zout:'Kichikroq'});
Object.assign(T.ru,{pushT:'Уведомления на телефон',pushOnSub:m=>`Придут за ${m} мин до записи, даже если приложение закрыто`,pushOffSub:'Для этого время и имя клиента хранятся на сервере напоминаний',pushNeedInst:'На iPhone уведомления работают только из приложения на экране «Домой»',pushNo:'Этот браузер не поддерживает уведомления',pushDenied:'Уведомления запрещены — включите их в настройках телефона',pushAsk:'Нужно разрешить уведомления',pushErr:'Не получилось. Попробуйте ещё раз',pushNoNet:'Нет интернета',pushOnT:'Уведомления включены',pushTest:'Проверить уведомление',pushTestBody:'Так будут выглядеть напоминания о записях',pushSent:'Отправлено — уведомление придёт через пару секунд',pushBody:(m,n,h)=>`Через ${m} мин: ${n} · ${h}`});
Object.assign(T.uz,{pushT:'Telefonga bildirishnomalar',pushOnSub:m=>`Yozuvdan ${m} daqiqa oldin keladi — ilova yopiq bo‘lsa ham`,pushOffSub:'Buning uchun vaqt va mijoz ismi eslatma serverida saqlanadi',pushNeedInst:'iPhone’da bildirishnomalar faqat «Uy» ekranidagi ilovadan ishlaydi',pushNo:'Bu brauzer bildirishnomalarni qo‘llamaydi',pushDenied:'Bildirishnomalar taqiqlangan — telefon sozlamalarida yoqing',pushAsk:'Bildirishnomalarga ruxsat bering',pushErr:'Bo‘lmadi. Yana urinib ko‘ring',pushNoNet:'Internet yo‘q',pushOnT:'Bildirishnomalar yoqildi',pushTest:'Bildirishnomani tekshirish',pushTestBody:'Yozuv eslatmalari shunday ko‘rinadi',pushSent:'Yuborildi — bir necha soniyada keladi',pushBody:(m,n,h)=>`${m} daqiqadan so‘ng: ${n} · ${h}`});
const WD={uz:['Yakshanba','Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba'],ru:['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота']};
const WS={uz:['Ya','Du','Se','Ch','Pa','Ju','Sh'],ru:['Вс','Пн','Вт','Ср','Чт','Пт','Сб']};
const MO={uz:['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']};
const MS={uz:['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'],ru:['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек']};
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={l:ic('<path d="M15 5l-7 7 7 7"/>'),r:ic('<path d="M9 5l7 7-7 7"/>'),arr:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),ok:ic('<path d="M4 12.5l5 5L20 6.5"/>'),x:ic('<path d="M6 6l12 12M18 6L6 18"/>'),plus:ic('<path d="M12 5v14M5 12h14"/>'),ph:ic('<path d="M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),tg:ic('<path d="M21 4L3 11l6 2 2 7 3-4 5 4 2-16zM9 13l9-6"/>'),lock:ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),face:ic('<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1M15 9v1M12 9v4h-1M9 16c2 1.5 4 1.5 6 0"/>'),bs:ic('<path d="M21 5H9l-6 7 6 7h12zM18 9l-6 6M12 9l6 6"/>'),search:ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),edit:ic('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>'),cal:ic('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),users:ic('<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M19 15c2 1 3 3 3 6"/>'),chart:ic('<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>'),gear:ic('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),sc:ic('<circle cx="6.5" cy="17.5" r="2.8"/><circle cx="17.5" cy="17.5" r="2.8"/><path d="M8.3 15.4L18.5 4M15.7 15.4L5.5 4"/>'),warn:ic('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>')};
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
const normPhone=p=>{const s=String(p||'').trim();let d=digits(s);if(!d||d==='998')return '';if(d.length===9)d='998'+d;
  if(d.length===12&&d.startsWith('998'))return `+998 ${d.slice(3,5)} ${d.slice(5,8)} ${d.slice(8,10)} ${d.slice(10)}`;return s};
// ввод номера: «+998 90 123 45 67»; чужие коды (+7 …) не трогаем
const PH0='+998 ';
const fmtPh=v=>{const s=String(v||'').trim();let d=digits(s);if(s.startsWith('+')&&!d.startsWith('998'))return s;if(d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);
  return (PH0+[d.slice(0,2),d.slice(2,5),d.slice(5,7),d.slice(7,9)].filter(Boolean).join(' ')).trim()};
const telNum=p=>{let d=digits(p);if(d.length===9)d='998'+d;return d.length>=11?'+'+d:d};

const ua=navigator.userAgent;
const isIOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isMobile=isIOS||/Android/i.test(ua);
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;

// ---------- данные ----------
const fresh=lang=>({v:1,nid:1,clients:[],recs:[],cfg:{lang,start:600,end:1260,step:30,off:[0],bio:false,bioId:null,pinHash:null,pinSalt:null,lastBk:null,since:TODAY,theme:'dark',remind:30,cal:{}}});
let D,cfg;
const applyTheme=()=>{const l=cfg&&cfg.theme==='light';document.documentElement.dataset.theme=l?'light':'dark';
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=l?'#F5F7FB':'#0B1120';try{localStorage.setItem(LSP+'theme',l?'light':'dark')}catch(e){}};
const use=d=>{D=d;cfg=d.cfg;applyTheme()};
const t=k=>T[cfg.lang][k];

const DEMO=!!window.BARBER_DEMO,LSP=DEMO?'barber-demo-':'barber-';
const DBN=DEMO?'barber-demo':'barber',STORE='kv';let dbh=null,saveT=0,dirty=false,dv=0;
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function load(){
  try{dbh=await openDB();return await new Promise((res,rej)=>{const q=dbh.transaction(STORE).objectStore(STORE).get('state');q.onsuccess=()=>res(q.result||null);q.onerror=()=>rej(q.error)})}
  catch(e){dbh=null;try{return JSON.parse(localStorage.getItem(LSP+'state')||'null')}catch(_){return null}}
}
function flush(){
  clearTimeout(saveT);if(!dirty)return;dirty=false;
  const snap=JSON.parse(JSON.stringify(D));
  const fail=()=>toast(t('storeErr'));
  if(dbh){try{const tx=dbh.transaction(STORE,'readwrite');tx.objectStore(STORE).put(snap,'state');tx.onerror=tx.onabort=fail}catch(e){fail()}return}
  try{localStorage.setItem(LSP+'state',JSON.stringify(snap))}catch(e){fail()}
}
function save(){dv++;dirty=true;clearTimeout(saveT);saveT=setTimeout(flush,250);pushLater()}
const newId=()=>D.nid++;

let S={tab:'cal',view:'week',date:TODAY,cid:null,cq:'',rp:'week',from:add(TODAY,-29),to:TODAY,sel:null,locked:true,pinMode:'unlock',pinBuf:'',pinNew:'',hid:0,fails:0,waitUntil:0,bioOk:false,instHide:false};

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

function toast(m,undo,lbl){const e=$('#toast');S.undo=undo||null;e.innerHTML=`<span>${esc(m)}</span>${undo?`<button data-act="undo">${esc(lbl||t('undo'))}</button>`:''}`;e.classList.add('on');e.classList.toggle('act',!!undo);clearTimeout(toast.h);toast.h=setTimeout(()=>{e.classList.remove('on','act');S.undo=null},undo?4500:2200)}
const snapR=()=>JSON.stringify(D.recs);
const undoTo=s=>()=>{D.recs=JSON.parse(s);save();render()};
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
  const top=`<div class="top"><div class="greet"><span class="logo">${IC.sc}</span><div class="gtx"><small>${h<12?t('gm'):h<18?t('gd'):t('ge')}</small><b>${esc(day?wday(k)+', '+dlong(k):dshort(k)+' – '+dshort(add(k,6)))}</b></div><button class="rb" data-act="lock" aria-label="${t('lock')}">${IC.lock}</button></div>
  <div class="dnav"><button class="rb" data-act="prev" aria-label="←">${IC.l}</button><div class="seg"><button data-act="view" data-v="day" class="${day?'on':''}">${t('day')}</button><button data-act="view" data-v="week" class="${day?'':'on'}">${t('week')}</button></div><button class="rb" data-act="next" aria-label="→">${IC.r}</button></div>
  ${needBk()?`<button class="bkbar" data-act="gobk">${IC.warn}<span>${t('bkBar')}</span></button>`:''}${day?hero(k):lvRow()}</div>`;
  const tb=k!==TODAY?`<button class="lnk" data-act="today">${t('today')}</button>`:'';
  const inst=S.instHide?'':instCard();
  if(!day)return top+weekShell();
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
  return `<button class="rec st-${r.st}" data-act="rec" data-id="${r.id}">${av(c)}<span class="tx"><b>${esc(c.name)}</b><small>${esc(c.phone)}</small></span><span class="pill p-${stOf(r)}">${r.st==='done'?IC.ok+fmtN(r.amt):t(stOf(r))}</span></button>`;
}
// ---------- полотно недели: фокус-день, умный масштаб, магнитный перенос ----------
const PT=10,LVH={far:44,mid:96,close:150},HMIN=40,HMAX=220;
const WV={H:LVH.close,F:null,st:null};
let C=null,LOCK=false,TRK=0;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const eo=k=>1-Math.pow(1-k,3),eback=k=>1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);
function tween(ms,cb,ease=eo,alive=()=>true){return new Promise(res=>{if(RM||ms<=0){cb(1);return res()}const t0=performance.now();const f=n=>{if(!alive())return res();const k=Math.min(1,(n-t0)/ms);cb(ease(k));k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)})}
const vib=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const offDay=k=>cfg.off.includes(parse(k).getDay());
const stOf=r=>r.st==='plan'&&(r.date<TODAY||(r.date===TODAY&&r.time+cfg.step<=nowMin()))?'unm':r.st;
const movable=r=>r&&r.st==='plan';
const future=(d,m)=>d>TODAY||(d===TODAY&&m>=nowMin());
const at=(d,m,ex)=>D.recs.find(r=>r.date===d&&r.time===m&&r.id!==ex);
const slotOk=(d,m,ex)=>!offDay(d)&&future(d,m)&&!at(d,m,ex);
const first=n=>String(n).trim().split(/\s+/)[0]||'?';
const shortN=n=>{const p=String(n).trim().split(/\s+/);return p[0]+(p[1]?' '+p[1][0]+'.':'')};
const tkey=r=>r.date+String(r.time).padStart(4,'0');
const lastAmt=cid=>{let b=null;D.recs.forEach(r=>{if(r.cid===cid&&r.st==='done'&&r.amt&&(!b||tkey(r)>tkey(b)))b=r});return b?b.amt:0};
const dayName=k=>k===TODAY?t('today'):wday(k);
const lvOf=H=>H<62?'far':H<130?'mid':'close';
const SI={
 done:'<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7.5 12.3 3 3 6-6.3" fill="none" stroke="#0B1120" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 noshow:'<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 8.5 7 7m0-7-7 7" fill="none" stroke="#0B1120" stroke-width="2.3" stroke-linecap="round"/></svg>',
 plan:'<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 unm:'<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 22 20H2z" fill="currentColor"/><path d="M12 9.5v4.5" stroke="#0B1120" stroke-width="2.3" stroke-linecap="round"/><circle cx="12" cy="17" r="1.3" fill="#0B1120"/></svg>'};

// жест одним пальцем: тап, удержание, перетаскивание
// После тапа по полотну iOS присылает ещё и click в ту же точку — он попадал в только что открытое окно. Гасим его.
let EAT=0;
addEventListener('click',e=>{if(EAT&&performance.now()<EAT){EAT=0;e.stopPropagation();e.preventDefault()}},true);
function track(e,h){
  const x0=e.clientX,y0=e.clientY,t0=performance.now(),id=e.pointerId;let mode=null,lx=x0,lt=t0,vx=0,pinned=false;TRK++;
  const ht=h.hold?setTimeout(()=>{if(!mode&&!(C&&C.pin)){mode='hold';LOCK=true;h.holdStart&&h.holdStart(x0,y0)}},h.hold):0;
  const mv=ev=>{if(ev.pointerId!==id)return;if(C&&C.pin){pinned=true;clearTimeout(ht);return}
    const dx=ev.clientX-x0,dy=ev.clientY-y0,now=performance.now(),dt=Math.max(1,now-lt);vx=vx*.4+.6*(ev.clientX-lx)/dt;lx=ev.clientX;lt=now;
    if(!mode){if(Math.hypot(dx,dy)<8)return;clearTimeout(ht);const hz=Math.abs(dx)>Math.abs(dy);
      if((h.axis==='x'&&!hz)||!h.move){mode='none';return}mode='drag';LOCK=true}
    if(mode==='drag')h.move(dx,dy,ev);else if(mode==='hold')h.holdMove&&h.holdMove(ev.clientX,ev.clientY,dx,dy)};
  const up=ev=>{if(ev.pointerId!==id)return;clearTimeout(ht);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);LOCK=false;TRK=Math.max(0,TRK-1);
    const dx=ev.clientX-x0,cancel=ev.type==='pointercancel'||pinned;if(performance.now()-lt>90)vx=0;
    if(!mode){if(!cancel&&performance.now()-t0<600&&h.tap){EAT=performance.now()+450;h.tap(ev)}}
    else if(mode==='drag')h.end&&h.end(cancel?0:dx,0,cancel?0:vx);
    else if(mode==='hold')h.holdEnd&&h.holdEnd(cancel)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
}

function lvRow(){
  const lv=lvOf(WV.H),tb=S.date!==TODAY?`<button class="lnk" data-act="today">${t('today')}</button>`:'';
  return `<div class="lvrow"><div class="seg" id="lvseg">${['far','mid','close'].map(k=>`<button data-act="lv" data-v="${k}" class="${lv===k?'on':''}">${t('lv_'+k)}</button>`).join('')}</div>${tb}</div>`;
}
function lvSeg(){const lv=lvOf(WV.H);document.querySelectorAll('#lvseg button').forEach(b=>b.classList.toggle('on',b.dataset.v===lv))}
const weekShell=()=>`<div class="wk" id="wk"><div class="wsc" id="wsc"><div class="wcv" id="wcv"><div class="whd" id="whd"></div><div class="wbody" id="wbody"></div></div></div><div class="wz"><button data-act="wout" aria-label="${t('zout')}">−</button><button data-act="win" aria-label="${t('zin')}">+</button></div></div>`;

function whead(d,i,w,lv){
  const l=dayRecs(d).filter(r=>r.st!=='noshow'),off=offDay(d),n=l.length,pct=Math.min(100,Math.round(n/Math.max(1,grid().length)*100)),s=sumA(l),dd=parse(d),wide=w>120;
  const cls=`wh${d===TODAY?' td':''}${off?' off':''}${wide?' wide':''}${d===WV.F&&lv==='close'?' fo':''}`,al=`aria-label="${esc(wday(d)+', '+dlong(d))}"`;
  const ld=`<span class="ld"><i style="width:${pct}%"></i></span>`;
  if(w<34)return `<button class="${cls}" data-i="${i}" ${al}><span class="wd">${WS[cfg.lang][dd.getDay()]}</span><b class="sm">${dd.getDate()}</b>${off?'':ld}</button>`;
  if(wide)return `<button class="${cls}" data-i="${i}" ${al}><b>${esc(dayName(d))}, ${dd.getDate()}</b>${off?`<span class="cn">${t('dayoff')}</span>`:`${ld}<span class="cn">${n?esc(t('recsN')(n))+(s?' · '+fmtN(s)+' '+t('sum'):''):t('freeSlot')}</span>`}</button>`;
  return `<button class="${cls}" data-i="${i}" ${al}><span class="wd">${WS[cfg.lang][dd.getDay()]}</span><b>${dd.getDate()}</b>${off?'<span class="cn">—</span>':`${ld}<span class="cn">${n||'·'}</span>`}</button>`;
}
function wblock(r,w,f,lv){
  const s=stOf(r),c=cById(r.cid)||{name:'?',phone:''},bh=cfg.step/60*WV.H-3;
  if(lv==='far'||bh<20)return '';
  if(f){const q=r.date===TODAY&&(s==='plan'||s==='unm'),sub=s==='done'?fmtN(r.amt)+' '+t('sum'):t(s);
    return `<div class="bg"><span class="bn2">${esc(q?shortN(c.name):c.name)}</span><span class="bs c-${s}">${SI[s]}${esc(sub)}</span>${bh>=64&&c.phone?`<span class="bp">${esc(c.phone)}</span>`:''}</div>${q?`<span class="ba"><button class="no" data-act="qno" data-id="${r.id}" aria-label="${t('noshow')}">${IC.x}</button><button class="ok" data-act="qdone" data-id="${r.id}" aria-label="${t('done')}">${IC.ok}</button></span>`:`<span class="bt">${tm(r.time)}</span>`}`}
  if(lv==='close')return '';
  const nm=esc(first(c.name)),ic=`<span class="bi c-${s}">${SI[s]}</span>`;
  if(w<80)return `<span class="bn">${nm}</span>${bh>=34?`<small>${ic}${w>=62?tm(r.time):''}</small>`:''}`;
  return `<span class="bn">${ic}${nm}</span>${bh>=50?`<small>${tm(r.time)}</small>`:''}`;
}

function mountWeek(){
  const sc=$('#wsc'),cv=$('#wcv'),hd=$('#whd'),bd=$('#wbody'),wk=$('#wk');if(!sc)return;
  const days=[...Array(7)].map((_,i)=>add(S.date,i));
  if(!days.includes(WV.F))WV.F=days.find(d=>d>=TODAY&&!offDay(d))||days.find(d=>!offDay(d))||days[0];
  const me={days,sc,pin:false,hh:''};C=me;
  const alive=()=>C===me;
  me.avail=()=>Math.max(200,sc.clientWidth-40);
  me.target=()=>{const k=clamp((WV.H-96)/44,0,1);return days.map(d=>d===WV.F?1+9*k:1)};
  me.wts=me.target();
  me.widths=()=>{const s=me.wts.reduce((a,b)=>a+b,0),a=me.avail();return me.wts.map(w=>a*w/s)};
  me.colX=i=>40+me.W.slice(0,i).reduce((a,b)=>a+b,0);
  me.rect=(i,m)=>({l:me.colX(i)+2,w:me.W[i]-4,t:PT+(m-cfg.start)/60*WV.H+1,h:cfg.step/60*WV.H-3});
  me.hdH=()=>hd.offsetHeight;
  me.cell=(x,y)=>{const r=bd.getBoundingClientRect(),lx=x-r.left;if(lx<40)return null;let i=0,acc=40;for(;i<7;i++){if(lx<acc+me.W[i])break;acc+=me.W[i]}if(i>6)return null;
    const m=cfg.start+Math.floor((y-r.top-PT)/WV.H*60/cfg.step)*cfg.step;if(m<cfg.start||m>=cfg.end)return null;return{i,d:days[i],m}};
  me.render=()=>{const lv=me.lv=lvOf(WV.H);me.W=me.widths();wk.className='wk lv-'+lv;
    const hrs=[];for(let h=Math.ceil(cfg.start/60);h<=Math.floor(cfg.end/60);h++)hrs.push(h);
    let b=`<div class="wlc">${hrs.map(h=>`<span class="wlb" data-h="${h}">${pad(h)}:00</span>`).join('')}</div>`;
    b+=days.map((d,i)=>{const off=offDay(d),f=d===WV.F&&lv==='close';
      return `<div class="wcol${d===TODAY?' td':''}${off?' off':''}" data-i="${i}">${off&&!f&&lv!=='close'?`<span class="offl">${t('offS')}</span>`:''}${f&&off&&!dayRecs(d).length?`<div class="offbig">${t('dayoff')}</div>`:''}${dayRecs(d).sort((a,b)=>a.time-b.time).map(r=>`<div class="wb ${stOf(r)}${f?' f':lv==='close'?' thin':''}" data-id="${r.id}" data-m="${r.time}">${wblock(r,me.W[i],f,lv)}</div>`).join('')}</div>`}).join('');
    b+=`<div class="wnow"><i></i></div><div class="wsnap" id="wsnap"><span>⇄ ${t('swap')}</span></div>`;
    bd.innerHTML=b;me.hh='';me.place()};
  me.place=()=>{const W=me.W=me.widths(),H=WV.H,tpl='40px '+W.map(w=>w.toFixed(2)+'px').join(' ');
    const hh='<span class="wcn"></span>'+days.map((d,i)=>whead(d,i,W[i],me.lv)).join('');if(hh!==me.hh){hd.innerHTML=hh;me.hh=hh}
    hd.style.gridTemplateColumns=tpl;bd.style.gridTemplateColumns=tpl;cv.style.setProperty('--H',H+'px');
    bd.style.height=(PT+(cfg.end-cfg.start)/60*H+14)+'px';
    bd.querySelectorAll('.wlb').forEach(l=>l.style.top=(PT+(l.dataset.h*60-cfg.start)/60*H)+'px');
    bd.querySelectorAll('[data-m]').forEach(x=>{const m=+x.dataset.m;x.style.top=(PT+(m-cfg.start)/60*H+1)+'px';x.style.height=(cfg.step/60*H-3)+'px'});
    const nw=bd.querySelector('.wnow'),ti=days.indexOf(TODAY),nm=nowMin();
    if(ti<0||nm<cfg.start||nm>cfg.end)nw.style.display='none';
    else{nw.style.display='';nw.style.top=(PT+(nm-cfg.start)/60*H)+'px';nw.firstChild.style.left=(me.colX(ti)-40)+'px';nw.firstChild.style.width=W[ti]+'px'}};
  // масштаб
  me.pinch0=(d,cx,cy,keepF)=>{const r=sc.getBoundingClientRect();me.pd=d;me.pH=WV.H;me.fy=cy-r.top;me.fmy=(sc.scrollTop+me.fy-me.hdH()-PT)/WV.H;
    if(!keepF&&lvOf(WV.H)!=='close'){const c=me.cell(cx,cy);if(c)WV.F=c.d}};
  me.setH=h=>{WV.H=clamp(h,HMIN,HMAX);me.wts=me.target();lvOf(WV.H)!==me.lv?me.render():me.place();sc.scrollTop=me.fmy*WV.H+me.hdH()+PT-me.fy;lvSeg()};
  me.zoomTo=(h1,ms=380)=>{const r=sc.getBoundingClientRect();me.pinch0(100,r.left+r.width/2,r.top+sc.clientHeight/2,true);const h0=WV.H;return tween(ms,k=>me.setH(h0+(h1-h0)*k),eo,alive)};
  me.focus=i=>{const d=days[i];if(d===WV.F&&me.lv==='close')return;const from=me.wts.slice();WV.F=d;me.render();const id=me.fid=(me.fid||0)+1;
    return tween(460,k=>{const to=me.target();me.wts=from.map((w,j)=>w+(to[j]-w)*k);me.place()},eback,()=>alive()&&id===me.fid)};
  me.step=dir=>{let i=days.indexOf(WV.F);do{i+=dir}while(i>=0&&i<7&&offDay(days[i]));if(i>=0&&i<7){me.focus(i);return}
    S.date=add(S.date,7*dir);const nds=[...Array(7)].map((_,j)=>add(S.date,j));WV.F=(dir>0?nds:nds.slice().reverse()).find(d=>!offDay(d))||nds[0];render()};
  const swipe=dir=>{if(me.lv==='close')me.step(dir);else{S.date=add(S.date,7*dir);if(WV.F)WV.F=add(WV.F,7*dir);render()}};
  // магниты: свободные окна всей недели
  const mags=(on,ex)=>{bd.querySelectorAll('.mag').forEach(x=>x.remove());if(!on)return;let n=0;
    bd.querySelectorAll('.wcol').forEach(col=>{const i=+col.dataset.i,d=days[i];grid().forEach(m=>{if(slotOk(d,m,ex)&&!at(d,m)){const x=document.createElement('i');x.className='mag';x.dataset.m=m;x.style.setProperty('--d',(i*40+(n++%6)*12)+'ms');col.append(x)}})});me.place()};
  const magHold=(bk,id)=>{const r=D.recs.find(x=>x.id===id),snap=bd.querySelector('#wsnap');let skip=false,lx=0,ly=0,dx0=0,dy0=0,s0=0,raf=0,tgt=null,lastK='';
    const upd=()=>{bk.style.transform=`translate(${dx0}px,${dy0+sc.scrollTop-s0}px) scale(1.06)`;const c=me.cell(lx,ly);let k=null;
      if(c&&!(c.d===r.date&&c.m===r.time)){const o2=at(c.d,c.m,id);if(!o2&&slotOk(c.d,c.m,id))k='free';else if(o2&&movable(o2)&&future(c.d,c.m))k='swap'}
      tgt=k?Object.assign(c,{k}):null;const kk=k?c.i+':'+c.m+k:'';if(kk===lastK)return;lastK=kk;
      if(!k){snap.style.display='none';return}const R=me.rect(c.i,c.m);Object.assign(snap.style,{display:'block',left:R.l+'px',top:R.t+'px',width:R.w+'px',height:R.h+'px'});snap.classList.toggle('swap',k==='swap');
      if(!RM&&snap.animate)snap.animate([{scale:1.14},{scale:1}],{duration:180,easing:'cubic-bezier(.2,1.4,.4,1)'});vib()};
    const loop=()=>{const R=sc.getBoundingClientRect();let v=0;if(ly>R.bottom-56)v=Math.min(12,(ly-R.bottom+56)/4+2);else if(ly<R.top+me.hdH()+36)v=-Math.min(12,(R.top+me.hdH()+36-ly)/4+2);if(v){sc.scrollTop+=v;upd()}raf=requestAnimationFrame(loop)};
    return{holdStart:(x,y)=>{if(me.pin||!movable(r)||me.W[days.indexOf(r.date)]<26){skip=true;return}lx=x;ly=y;s0=sc.scrollTop;bk.classList.add('lift');wk.classList.add('mv');mags(true,id);vib();raf=requestAnimationFrame(loop)},
      holdMove:(x,y,dx,dy)=>{if(skip)return;lx=x;ly=y;dx0=dx;dy0=dy;upd()},
      holdEnd:cancel=>{if(skip)return;cancelAnimationFrame(raf);wk.classList.remove('mv');mags(false);snap.style.display='none';bk.classList.remove('lift');
        if(!cancel&&tgt&&tgt.k==='free'){bk.style.transform='';moveRec(r,tgt.d,tgt.m);return}
        bk.classList.add('back');bk.style.transform='';setTimeout(()=>bk.classList.remove('back'),320);
        if(!cancel&&tgt&&tgt.k==='swap')askSwap(r,at(tgt.d,tgt.m,id))}}};
  me.tapEmpty=ev=>{const c=me.cell(ev.clientX,ev.clientY);if(!c)return;
    if(me.lv==='far'){WV.F=c.d;me.zoomTo(LVH.close);return}
    if(me.lv==='close'&&c.d!==WV.F){me.focus(c.i);return}
    if(!at(c.d,c.m))sheetNew(c.d,c.m)};
  me.tapBlock=id=>{const r=D.recs.find(x=>x.id===id);if(!r)return;
    if(me.lv==='far'){WV.F=r.date;me.zoomTo(LVH.close);return}
    if(me.lv==='close'&&r.date!==WV.F){me.focus(days.indexOf(r.date));return}
    sheetRec(id)};
  bd.addEventListener('pointerdown',e=>{if(me.pin||e.button>0||e.target.closest('button'))return;
    const bk=e.target.closest('.wb'),base={axis:'x',move:dx=>{bd.style.transform=`translateX(${dx*.25}px)`},
      end:(dx,dy,vx)=>{bd.style.transition='transform .25s';bd.style.transform='';setTimeout(()=>{bd.style.transition=''},260);if(Math.abs(dx)>50||(Math.abs(dx)>20&&Math.abs(vx)>.5))swipe(dx<0?1:-1)}};
    if(!bk){track(e,Object.assign(base,{tap:ev=>me.tapEmpty(ev)}));return}
    const id=+bk.dataset.id;track(e,Object.assign(base,{hold:380,tap:()=>me.tapBlock(id)},magHold(bk,id)))});
  hd.addEventListener('click',e=>{const h=e.target.closest('.wh');if(!h)return;const i=+h.dataset.i;
    if(me.lv!=='close'){WV.F=days[i];me.zoomTo(LVH.close)}else me.focus(i)});
  sc.addEventListener('touchstart',e=>{if(e.touches.length===2){e.preventDefault();me.pin=true;LOCK=true;const[a,b]=e.touches;me.pinch0(Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2)}},{passive:false});
  sc.addEventListener('touchmove',e=>{if(me.pin&&e.touches.length===2){e.preventDefault();const[a,b]=e.touches;me.setH(me.pH*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/me.pd)}},{passive:false});
  sc.addEventListener('touchend',e=>{if(e.touches.length<2&&me.pin){me.pin=false;LOCK=false}});
  sc.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();me.pinch0(100,e.clientX,e.clientY);me.setH(WV.H*Math.exp(-e.deltaY/100))},{passive:false});
  sc.addEventListener('contextmenu',e=>e.preventDefault());
  sc.addEventListener('scroll',()=>{WV.st=sc.scrollTop},{passive:true});
  me.render();
  if(WV.st==null){const l=days.includes(TODAY)?nowMin():(D.recs.filter(r=>days.includes(r.date)).map(r=>r.time).sort((a,b)=>a-b)[0]??cfg.start);
    sc.scrollTop=Math.max(0,PT+(l-cfg.start)/60*WV.H-(sc.clientHeight-me.hdH())*.3)}
  else sc.scrollTop=WV.st;
  if(S.fx){const f=S.fx;S.fx=null;const el=bd.querySelector(`.wb[data-id="${f.id}"]`);if(el)requestAnimationFrame(()=>el.classList.add('fx-'+f.k))}
}
function moveRec(r,d,m){const prev=snapR();r.date=d;r.time=m;save();S.fx={id:r.id,k:'move'};render();toast(`${t('moved')}: ${dayName(d)}, ${tm(m)}`,undoTo(prev))}
function askSwap(a,b){if(!a||!b)return;S.swap=[a.id,b.id];
  const row=(x,y)=>{const c=cById(x.cid);return `<div class="cl">${av(c)}<span class="tx"><span class="nm">${esc(c.name)}</span><small>${esc(dayName(x.date))}, ${tm(x.time)} → ${esc(dayName(y.date))}, ${tm(y.time)}</small></span></div>`};
  openSheet(`<h2>${t('swapQ')}</h2><div class="card list" style="margin-top:12px">${row(a,b)}${row(b,a)}</div><div class="acts"><button class="btn pri" data-act="swapyes">${t('swap')}</button><button class="btn" data-act="close">${t('cancel')}</button></div>`)}

// ---------- окна (записи) ----------
function sheetNew(d,m){
  S.nd=d;S.nt=m;
  openSheet(`<h2>${t('newrec')}</h2><p class="sub">${esc(wday(d))}, ${esc(dlong(d))} · <b>${tm(m)}</b></p><label class="srch">${IC.search}<input id="q" placeholder="${t('search')}" autocomplete="off"></label><div class="card list" style="margin-top:10px" id="qres">${qres('')}</div><div class="nf"><h3>${t('newcl')}</h3><input class="in" id="nn" placeholder="${t('name')}" autocomplete="off"><input class="in" id="np" placeholder="+998 90 123 45 67" value="${PH0}" inputmode="tel" autocomplete="off"><button class="btn pri full" data-act="bookNew">${IC.plus}${t('add')}</button></div>`);
}
function qres(q){
  const qq=q.trim().toLowerCase(),qd=digits(q);
  if(!D.clients.length)return `<p class="empty">${t('noCl')}</p>`;
  const l=sorted().map(x=>x[0]).filter(c=>!qq||c.name.toLowerCase().includes(qq)||(qd.length>1&&digits(c.phone).includes(qd))).slice(0,5);
  return l.map(c=>`<button class="cl" data-act="book" data-cid="${c.id}">${av(c)}<span class="tx"><span class="nm">${esc(c.name)}</span><small>${esc(c.phone)}</small></span></button>`).join('')||`<p class="empty">${t('notfound')}</p>`;
}
// ---------- календарь телефона: напоминания барберу без сервера ----------
const icsEsc=x=>String(x||'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/([,;])/g,'\\$1');
const icsDT=(d,m)=>d.replace(/-/g,'')+'T'+pad(Math.floor(m/60))+pad(m%60)+'00';
const recSig=r=>r.date+'|'+r.time;
const isFut=r=>r.st==='plan'&&(r.date>TODAY||(r.date===TODAY&&r.time>nowMin()));
const calSt=r=>{const c=cfg.cal||{};return !c[r.id]?'':c[r.id]===recSig(r)?'in':'moved'};
const calTodo=()=>D.recs.filter(r=>isFut(r)&&calSt(r)!=='in').sort((a,b)=>tkey(a).localeCompare(tkey(b)));
function icsOf(list){
  const st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const ev=list.map(r=>{const c=cById(r.cid);return ['BEGIN:VEVENT',`UID:barber-${r.id}-${icsDT(r.date,r.time)}@pulatovs-s.github.io`,`DTSTAMP:${st}`,
    `DTSTART:${icsDT(r.date,r.time)}`,`DTEND:${icsDT(r.date,r.time+cfg.step)}`,`SUMMARY:${icsEsc('✂ '+c.name)}`,c.phone?`DESCRIPTION:${icsEsc(c.phone)}`:'',
    'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${icsEsc(c.name+' · '+tm(r.time))}`,`TRIGGER:-PT${cfg.remind||30}M`,'END:VALARM','END:VEVENT'].filter(Boolean).join('\r\n')});
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Barber//RU','CALSCALE:GREGORIAN','METHOD:PUBLISH',...ev,'END:VCALENDAR'].join('\r\n')+'\r\n';
}
const gcal=r=>{const c=cById(r.cid),q=new URLSearchParams({action:'TEMPLATE',text:'✂ '+c.name,dates:icsDT(r.date,r.time)+'/'+icsDT(r.date,r.time+cfg.step),details:c.phone||''});
  try{q.set('ctz',Intl.DateTimeFormat().resolvedOptions().timeZone)}catch(e){}return 'https://calendar.google.com/calendar/render?'+q};
// Как у известных библиотек: на iPhone файл календаря открывается только по нажатию на ссылку — поэтому окно с кнопками.
function calSheet(ids){
  const list=ids.map(id=>D.recs.find(r=>r.id===id)).filter(Boolean);if(!list.length){toast(t('calNone'));return}
  S.calIds=list.map(r=>r.id);const ics=icsOf(list),one=list.length===1,r=list[0];
  if(S.calUrl)URL.revokeObjectURL(S.calUrl);S.calUrl=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));
  const sub=one?`${esc(cById(r.cid).name)} · ${esc(wday(r.date))}, ${esc(dlong(r.date))} · <b>${tm(r.time)}</b>`:esc(t('calN')(list.length));
  let b='';
  if(isIOS)b+=`<a class="btn pri full" data-act="calmark" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}" target="_blank" rel="noopener">${IC.cal}${t('calApple')}</a>`;
  else if(one)b+=`<a class="btn pri full" data-act="calmark" href="${esc(gcal(r))}" target="_blank" rel="noopener">${IC.cal}${t('calGoogle')}</a>`;
  b+=`<a class="btn full${!isIOS&&!one?' pri':''}" data-act="calmark" href="${S.calUrl}" download="barber-${one?r.date+'-'+tm(r.time).replace(':',''):'zapisi'}.ics">${t('calFile')}</a>`;
  openSheet(`<h2>${t('toCal')}</h2><p class="sub">${sub}</p><p class="note" style="margin:10px 0 14px">${esc(isIOS?t('calNote')(cfg.remind||30):t('calNoteA')(cfg.remind||30))}</p><div class="calb">${b}</div><button class="btn full" data-act="close" style="margin-top:8px">${t('cancel')}</button>`);
}
function calMark(){cfg.cal=cfg.cal||{};const keep={};D.recs.forEach(r=>{if(isFut(r)&&cfg.cal[r.id])keep[r.id]=cfg.cal[r.id]});
  (S.calIds||[]).forEach(id=>{const r=D.recs.find(x=>x.id===id);if(r)keep[id]=recSig(r)});cfg.cal=keep;save();setTimeout(()=>{closeSheet();render()},600)}

// ---------- push-уведомления барберу (сервер напоминаний на Cloudflare) ----------
// На сервер уходит только время напоминания и строка «Через 30 мин: Имя · 14:00». Телефоны и суммы не уходят.
const PUSH='https://barber-push.barber-app.workers.dev',VAPID='BB5kdjiBy8qg1RtbikG5QVYJLgzOo1d-d9sEznnFT_a4f3GggIHTg8UAn14OWCIGBDrzN-4tTB_vJSMd2sgMLeE';
const pushOk=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const pushOn_=()=>!!(cfg&&cfg.push&&cfg.push.on);
const vapidKey=()=>{let s=VAPID.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const swReady=()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,rej)=>setTimeout(()=>rej(new Error('sw')),10000))]);
const pushApi=(p,b)=>fetch(PUSH+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)})
  .then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok)throw Object.assign(new Error(j.error||r.status),{code:r.status});return j}));
let pushT=0,pushSig='';
function pushItems(){
  const m=cfg.remind||30,now=Date.now(),lim=add(TODAY,45),out=[];
  D.recs.forEach(r=>{if(r.st!=='plan'||r.date<TODAY||r.date>lim)return;const c=cById(r.cid);if(!c)return;
    const[y,mo,d]=r.date.split('-').map(Number),at=new Date(y,mo-1,d,0,r.time).getTime()-m*60000;if(at<=now)return;
    out.push({k:`${r.id}|${r.date}|${r.time}|${m}`,at,title:'Barber',body:t('pushBody')(m,c.name,tm(r.time)),tag:'rec-'+r.id})});
  return out.sort((a,b)=>a.at-b.at).slice(0,600);
}
function pushLater(){if(pushOn_()){clearTimeout(pushT);pushT=setTimeout(()=>pushSync(),1500)}}
async function pushSync(force){
  const p=cfg.push;if(!p||!p.on||!p.id||!navigator.onLine)return;
  const items=pushItems(),sig=JSON.stringify(items.map(x=>[x.k,x.body]));
  if(!force&&sig===pushSig)return;
  try{await pushApi('/sync',{id:p.id,secret:p.secret,items});pushSig=sig}
  catch(e){if(e.code===403)pushRenew()}
}
// При каждом запуске: обновить подписку на сервере (адрес подписки телефона мог смениться) и отправить расписание.
async function pushRenew(){
  const p=cfg.push;if(!p||!p.on||!pushOk())return;
  if(Notification.permission==='denied'){cfg.push={on:false};save();render();return}
  if(Notification.permission!=='granted'||!navigator.onLine)return;
  try{const reg=await swReady();const sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:vapidKey()});
    const r=await pushApi('/register',{sub:sub.toJSON(),id:p.id,secret:p.secret});
    if(r.id!==p.id||r.secret!==p.secret){cfg.push={on:true,id:r.id,secret:r.secret};save()}
    pushSig='';await pushSync(true)}catch(e){}
}
async function pushEnable(){
  if(isIOS&&!standalone()){toast(t('pushNeedInst'));return}
  if(!pushOk()){toast(t('pushNo'));return}
  if(!navigator.onLine){toast(t('pushNoNet'));return}
  const perm=Notification.requestPermission(); // сразу в обработчике нажатия — иначе iPhone не покажет запрос
  S.pushBusy=true;render();
  try{
    const ok=await perm;if(ok!=='granted'){toast(t(ok==='denied'?'pushDenied':'pushAsk'));return}
    const reg=await swReady();
    const sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:vapidKey()});
    const p=cfg.push||{},r=await pushApi('/register',{sub:sub.toJSON(),id:p.id,secret:p.secret});
    cfg.push={on:true,id:r.id,secret:r.secret};save();pushSig='';await pushSync(true);toast(t('pushOnT'));
  }catch(e){toast(t(navigator.onLine?'pushErr':'pushNoNet'))}
  finally{S.pushBusy=false;render()}
}
async function pushDisable(){
  const p=cfg.push||{};cfg.push={on:false};pushSig='';save();render();
  try{if(p.id)await pushApi('/unregister',{id:p.id,secret:p.secret})}catch(e){}
  try{const reg=await swReady(),s=await reg.pushManager.getSubscription();if(s)await s.unsubscribe()}catch(e){}
}
async function pushTest(){
  const p=cfg.push;if(!p||!p.on)return;
  try{const r=await pushApi('/test',{id:p.id,secret:p.secret,title:'Barber',body:t('pushTestBody')});
    if(r.ok)toast(t('pushSent'));else{toast(t('pushErr'));if(r.code===404||r.code===410){cfg.push={on:false};save();render()}}}
  catch(e){if(e.code===403){cfg.push={on:false};save();render()}toast(t(navigator.onLine?'pushErr':'pushNoNet'))}
}
function pushRow(){
  const on=pushOn_();
  const sub=on?t('pushOnSub')(cfg.remind||30):isIOS&&!standalone()?t('pushNeedInst'):!pushOk()?t('pushNo'):Notification.permission==='denied'?t('pushDenied'):t('pushOffSub');
  return `<div class="it"><span class="tx"><span>${t('pushT')}</span><small class="sub2">${esc(sub)}</small></span><button class="sw${on?' on':''}" data-act="push" role="switch" aria-checked="${on}" aria-label="${t('pushT')}"${S.pushBusy?' disabled':''}></button></div>`+
    (on?`<button class="it lnkr" data-act="pushtest"><span>${t('pushTest')}</span>${IC.r}</button>`:'');
}

function book(cid){
  if(D.recs.some(r=>r.date===S.nd&&r.time===S.nt)){toast(t('busy'));return}
  const nr={id:newId(),cid,date:S.nd,time:S.nt,st:'plan',amt:0};D.recs.push(nr);save();
  const vis=S.tab==='cal'&&S.view==='week'&&S.nd>=S.date&&S.nd<add(S.date,7);closeSheet();if(S.tab!=='cal')S.view='week';if(!vis)S.date=S.nd;WV.F=S.nd;S.tab='cal';S.cid=null;render();if(isFut(nr)&&!pushOn_())toast(t('booked'),()=>calSheet([nr.id]),t('toCal'));else toast(t('booked'));
}
function contact(c){
  if(!digits(c.phone))return '';
  const n=telNum(c.phone);
  return `<div class="ct"><a class="btn" href="tel:${n}">${IC.ph}${t('call')}</a><a class="btn" href="https://t.me/${n.startsWith('+')?n:'+'+n}" target="_blank" rel="noopener">${IC.tg}Telegram</a></div>`;
}
function sheetRec(id){
  const r=D.recs.find(x=>x.id===id);if(!r)return;const c=cById(r.cid);S.rid=id;
  let h=`<button class="rn" data-act="client" data-id="${c.id}">${av(c)}<span><b>${esc(c.name)}</b><small>${esc(c.phone)}</small></span>${IC.r}</button><p class="sub">${esc(wday(r.date))}, ${esc(dlong(r.date))} · <b>${tm(r.time)}</b> &nbsp;<span class="pill p-${stOf(r)}">${t(stOf(r))}</span></p>${contact(c)}`;
  if(isFut(r)){const cs=calSt(r);h+=`<button class="btn full calr${cs==='in'?' in':''}" data-act="cal1">${IC.cal}${cs==='in'?t('inCal'):cs==='moved'?t('calMoved'):t('toCal')}</button>`}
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
  openSheet(`<h2>${e?t('editcl'):t('newcl')}</h2><label class="lb" for="fn">${t('name')}</label><input class="in" id="fn" value="${e?esc(c.name):''}" autocomplete="off"><label class="lb" for="fp">${t('phone')}</label><input class="in" id="fp" inputmode="tel" placeholder="+998 90 123 45 67" value="${e&&c.phone?esc(c.phone):PH0}" autocomplete="off">${e?'':`<label class="lb" for="fo">${t('note')}</label><textarea class="in ta" id="fo" placeholder="${t('notePh')}"></textarea>`}<div class="acts" id="acts" style="margin-top:16px"><button class="btn pri" data-act="savecl">${t('save')}</button>${e?`<button class="btn red" data-act="delcl">${t('delcl')}</button>`:`<button class="btn" data-act="close">${t('cancel')}</button>`}</div>`);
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
  const hist=D.recs.filter(r=>r.cid===id).sort((a,b)=>tkey(b).localeCompare(tkey(a))).slice(0,20);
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
  <div class="sect"><div class="card"><div class="it"><span>${t('lang')}</span><div class="seg"><button data-act="lang" data-l="uz" class="${cfg.lang==='uz'?'on':''}">O‘zbekcha</button><button data-act="lang" data-l="ru" class="${cfg.lang==='ru'?'on':''}">Русский</button></div></div><div class="it"><span>${t('theme')}</span><div class="seg"><button data-act="theme" data-v="dark" class="${cfg.theme!=='light'?'on':''}">${t('thDark')}</button><button data-act="theme" data-v="light" class="${cfg.theme==='light'?'on':''}">${t('thLight')}</button></div></div></div></div>
  <div class="sect"><div class="card"><div class="it"><span>${t('hours')}</span><span class="hh">${hrs(5,12,cfg.start,'hs')} – ${hrs(15,24,cfg.end,'he')}</span></div>
  <div class="it col"><span>${t('daysoff')}</span><div class="dch">${[1,2,3,4,5,6,0].map(i=>`<button data-act="off" data-i="${i}" class="${cfg.off.includes(i)?'on':''}" aria-pressed="${cfg.off.includes(i)}">${WS[cfg.lang][i]}</button>`).join('')}</div></div>
  <div class="it"><span>${t('step')}</span><div class="seg">${[30,60].map(s=>`<button data-act="step" data-s="${s}" class="${cfg.step===s?'on':''}">${s} ${t('min')}</button>`).join('')}</div></div></div></div>
  <div class="sect"><div class="card"><h4>${t('pin')}</h4><button class="it lnkr" data-act="chpin"><span>${t('chpin')}</span>${IC.r}</button><div class="it"><span>${t('bio')}</span><button class="sw${cfg.bio?' on':''}" data-act="bio" role="switch" aria-checked="${cfg.bio}" aria-label="${t('bio')}"></button></div><button class="it lnkr" data-act="lock"><span>${t('lock')}</span>${IC.lock}</button></div></div>
  <div class="sect"><div class="card"><h4>${t('remT')}</h4>${pushRow()}<div class="it"><span>${t('remBefore')}</span><div class="seg">${[15,30,60].map(v=>`<button data-act="remind" data-v="${v}" class="${(cfg.remind||30)===v?'on':''}">${v}</button>`).join('')}</div></div><button class="it lnkr" data-act="calall"><span class="tx"><span>${t('calAll')}</span><small class="sub2">${esc(t('calAllSub')(calTodo().length))}</small></span>${IC.r}</button></div></div>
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
  const wkm=S.tab==='cal'&&S.view==='week';scr.classList.toggle('wkm',wkm);if(!wkm){C=null;S.fx=null}
  scr.innerHTML=S.tab==='cal'?cal():S.tab==='clients'?cli():S.tab==='rep'?rep():sett();
  if(v===lastV)scr.scrollTop=top;
  else{scr.scrollTop=0;const n=scr.querySelector('.row.now');if(n)scr.scrollTop=Math.max(0,n.getBoundingClientRect().top-scr.getBoundingClientRect().top-scr.clientHeight/3)}
  lastV=v;if(wkm)mountWeek();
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
    case 'prev':case 'next':{const n=(a==='prev'?-1:1)*(S.view==='day'?1:7);S.date=add(S.date,n);if(WV.F)WV.F=add(WV.F,n);render();break}
    case 'today':S.date=TODAY;WV.F=TODAY;render();break;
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
      r.date=d;r.time=m;save();closeSheet();S.date=r.date;WV.F=r.date;S.tab='cal';S.cid=null;render();toast(t('moved'));break}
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
    case 'undo':{const f=S.undo;S.undo=null;$('#toast').classList.remove('on','act');if(f)f();break}
    case 'qdone':{const q=D.recs.find(x=>x.id===+b.dataset.id);if(!q)break;const am=lastAmt(q.cid);
      if(!am){sheetRec(q.id);setTimeout(()=>{const a=$('#amt');if(a)a.focus()},250);break}
      const prev=snapR();q.st='done';q.amt=am;save();S.fx={id:q.id,k:'done'};render();toast(`${t('done')}: ${fmtN(am)} ${t('sum')}`,undoTo(prev));break}
    case 'qno':{const q=D.recs.find(x=>x.id===+b.dataset.id);if(!q)break;const prev=snapR();q.st='noshow';q.amt=0;save();render();toast(t('noshow'),undoTo(prev));break}
    case 'lv':if(C)C.zoomTo(LVH[b.dataset.v]);break;
    case 'win':if(C)C.zoomTo(clamp(WV.H*1.4,HMIN,HMAX));break;
    case 'wout':if(C)C.zoomTo(clamp(WV.H/1.4,HMIN,HMAX));break;
    case 'swapyes':{const[a2,b2]=(S.swap||[]).map(id=>D.recs.find(x=>x.id===id));if(!a2||!b2){closeSheet();break}const prev=snapR();
      [a2.date,b2.date]=[b2.date,a2.date];[a2.time,b2.time]=[b2.time,a2.time];save();closeSheet();render();
      toast(`${t('swapped')}: ${shortN(cById(a2.cid).name)} ↔ ${shortN(cById(b2.cid).name)}`,undoTo(prev));break}
    case 'rp':S.rp=b.dataset.v;S.sel=null;render();break;
    case 'bsel':S.sel=b.dataset.d;render();break;
    case 'lang':cfg.lang=b.dataset.l;save();render();break;
    case 'cal1':calSheet([S.rid]);break;
    case 'calall':calSheet(calTodo().map(r=>r.id));break;
    case 'calmark':calMark();break;
    case 'remind':cfg.remind=+b.dataset.v||30;save();render();break;
    case 'push':if(S.pushBusy)break;if(pushOn_())pushDisable();else pushEnable();break;
    case 'pushtest':pushTest();break;
    case 'theme':cfg.theme=b.dataset.v==='light'?'light':'dark';save();applyTheme();render();break;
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
  if(id==='q'){$('#qres').innerHTML=qres(v);if(/\d/.test(v))$('#np').value=fmtPh(v);else $('#nn').value=v}
  else if((id==='np'||id==='fp')&&/^insert/.test(e.inputType||'')&&e.target.selectionStart===v.length){e.target.value=fmtPh(v)}
  else if(id==='cq'){S.cq=v;$('#clist').innerHTML=clist()}
  else if(id==='amt'){const d=digits(v).slice(0,9);e.target.value=d?fmtN(+d):''}
  else if(id==='note'){const c=cById(S.cid);if(c){c.note=v;save()}}
});
document.addEventListener('focusin',e=>{const x=e.target;if((x.id==='np'||x.id==='fp')&&!x.value.trim()){x.value=PH0}
  if(x.id==='np'||x.id==='fp')setTimeout(()=>{try{const n=x.value.length;x.setSelectionRange(n,n)}catch(_){}},0)});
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
document.addEventListener('touchmove',e=>{if(LOCK||e.touches.length>1||(e.scale!==undefined&&e.scale!==1))e.preventDefault()},{passive:false});
let tx=0,ty=0;const scrEl=$('#scr');
scrEl.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
scrEl.addEventListener('touchend',e=>{if(!D||S.locked||S.tab!=='cal'||S.view!=='day')return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){S.date=add(S.date,(dx<0?1:-1)*(S.view==='day'?1:7));render()}},{passive:true});
document.addEventListener('visibilitychange',()=>{
  if(!D)return;
  if(document.hidden){S.hid=Date.now();flush();return}
  if(S.hid&&Date.now()-S.hid>5*60e3&&cfg.pinHash&&!S.locked)lockNow();
  tick();pushLater();
});
window.addEventListener('pagehide',()=>{if(D)flush()});
addEventListener('online',()=>{if(D)pushSync()});

// смена дня в полночь и движение линии «сейчас»
function tick(){
  if(!D)return;
  const k=key(new Date());
  if(k!==TODAY){const old=TODAY;TODAY=k;if(S.date===old)S.date=k;if(!S.locked&&!sheetOpen())render();return}
  if(!S.locked&&!sheetOpen()&&S.tab==='cal'&&(S.view==='day'&&S.date===TODAY||S.view==='week'&&!TRK&&!LOCK&&!(C&&C.pin)))render();
}
setInterval(tick,30000);

window.addEventListener('resize',()=>{if(C)C.place()});

// ---------- старт ----------
(async()=>{
  const d=await load();
  const lang=(navigator.language||'').toLowerCase().startsWith('uz')?'uz':'ru';
  if(d&&Array.isArray(d.clients)&&Array.isArray(d.recs)){const f=fresh(lang);d.cfg=Object.assign(f.cfg,d.cfg||{});if(!Number.isInteger(d.nid))d.nid=Math.max(0,...d.clients.map(c=>c.id),...d.recs.map(r=>r.id))+1;use(d)}
  else{const f=fresh(lang);use(DEMO&&window.barberSeed?window.barberSeed(f):f);save()}
  S.pinMode=cfg.pinHash?'unlock':'set';
  render();
  try{S.bioOk=!!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){S.bioOk=false}
  if(S.locked)drawLock();
  pushRenew();
})();
// «Назад» (Android, жест): не выходим из приложения, а идём на шаг назад. Выход — только вторым нажатием на главном экране.
let backT=0;
const armBack=()=>{try{history.pushState({bb:1},'')}catch(e){}};
try{history.replaceState({bb:0},'');armBack()}catch(e){}
addEventListener('popstate',()=>{
  if(D){
    const root=()=>{if(Date.now()-backT<2000){history.back();return true}backT=Date.now();toast(t('exitQ'));return false};
    if(S.locked&&S.pinMode==='change'){S.locked=false;S.pinMode='unlock';S.pinBuf='';S.pinNew='';drawLock()}
    else if(S.locked){if(root())return}
    else if(sheetOpen())closeSheet();
    else if(S.cid){S.cid=null;render()}
    else if(S.tab!=='cal'){S.tab='cal';render()}
    else if(S.view==='day'){S.view='week';render()}
    else if(root())return;
  }
  armBack();
});
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
