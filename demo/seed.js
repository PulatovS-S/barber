// Демо Barber: тестовые клиенты и записи примерно на два месяца
// (≈5 недель назад и ≈4 недели вперёд от сегодняшнего дня).
// Срабатывает только при первом запуске демо: данные лежат в отдельной базе «barber-demo»,
// настоящие данные барбера не трогаются.
window.barberSeed = function (f) {
  let s = 20261206;
  const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const p2 = n => String(n).padStart(2, '0');
  const key = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const now = new Date(), today = key(now), nowMin = now.getHours() * 60 + now.getMinutes();
  const add = (k, n) => { const [y, m, d] = k.split('-').map(Number); return key(new Date(y, m - 1, d + n)); };
  const dow = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).getDay(); };

  const first = ['Azizbek', 'Javohir', 'Sardor', 'Jasur', 'Bekzod', 'Shoxrux', 'Otabek', 'Ulug‘bek', 'Doniyor', 'Akmal',
    'Behruz', 'Sherzod', 'Rustam', 'Timur', 'Eldor', 'Farrux', 'Diyorbek', 'Sanjar', 'Nodir', 'Islom',
    'Abdulloh', 'Mirjalol', 'Asadbek', 'Bobur', 'Kamron', 'Oybek', 'Sherali', 'Muhammadali', 'Zafar', 'Ilhom',
    'Anvar', 'Jamshid', 'Lazizbek', 'Xurshid', 'Sanjarbek', 'Komil', 'Elyor', 'Shahzod', 'Ravshan', 'Umid',
    'Fayzulla', 'Hasan', 'Husan', 'Murod', 'Ibrohim'];
  const last = ['Karimov', 'Yusupov', 'Rashidov', 'Aliyev', 'Qodirov', 'Ergashev', 'Nazarov', 'Tursunov', 'Xolmatov', 'Ahmedov',
    'Mirzayev', 'Saidov', 'Usmonov', 'Abdullayev', 'Sobirov', 'Hamidov', 'Raximov', 'Ismoilov', 'Jo‘rayev', 'To‘xtayev'];
  const ops = ['90', '91', '93', '94', '95', '97', '99', '33', '88'];
  const notes = ['Коротко по бокам, сверху 4 см', 'Фейд + борода', 'Только машинкой, насадка 3', 'Не любит, когда коротко спереди',
    'Борода — подровнять контур', 'Классика, пробор слева', 'Приводит сына', 'Опаздывает минут на 10'];
  const prices = [60000, 70000, 80000, 80000, 90000, 100000, 100000, 120000, 150000];

  const start = add(today, -34), end = add(today, 27);
  const clients = [], recs = [];
  let id = 1;
  const used = new Set();
  for (let i = 0; i < first.length; i++) {
    let name; do { name = first[i] + ' ' + pick(last); } while (used.has(name)); used.add(name);
    const ph = '+998 ' + pick(ops) + ' ' + Math.floor(100 + rnd() * 900) + ' ' + p2(Math.floor(rnd() * 100)) + ' ' + p2(Math.floor(rnd() * 100));
    clients.push({ id: id++, name, phone: i % 11 === 10 ? '' : ph, note: i < 8 ? notes[i] : '', created: add(start, -Math.floor(rnd() * 90)), _p: pick(prices), _w: i < 14 ? 5 : i < 30 ? 2 : 1 });
  }
  const pool = []; clients.forEach(c => { for (let k = 0; k < c._w; k++) pool.push(c); });

  for (let d = start; d <= end; d = add(d, 1)) {
    if (f.cfg.off.includes(dow(d))) continue;
    const diff = Math.round((new Date(d) - new Date(today)) / 864e5);
    let fill = diff < 0 ? 0.62 : diff === 0 ? 0.7 : Math.max(0.08, 0.66 - diff * 0.024);
    if (dow(d) === 6) fill += 0.18;
    const today_ = new Set();
    for (let m = f.cfg.start; m < f.cfg.end; m += f.cfg.step) {
      if (rnd() > fill) continue;
      let c, tries = 0; do { c = pick(pool); tries++; } while (today_.has(c.id) && tries < 20);
      if (today_.has(c.id)) continue; today_.add(c.id);
      const past = d < today || (d === today && m + f.cfg.step <= nowMin);
      let st = 'plan', amt = 0;
      if (past) {
        const r = rnd();
        if (diff >= -3 && r < 0.07) st = 'plan';            // «Не отмечено» — забыл отметить
        else if (r < 0.07) st = 'noshow';
        else { st = 'done'; amt = c._p + (rnd() < 0.2 ? pick([-10000, 10000, 20000]) : 0); }
      }
      recs.push({ id: id++, cid: c.id, date: d, time: m, st, amt });
    }
  }
  clients.forEach(c => { delete c._p; delete c._w; });
  f.clients = clients; f.recs = recs; f.nid = id;
  f.cfg.since = start; f.cfg.lastBk = today;
  return f;
};
