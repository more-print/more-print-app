// ── ราคา + เวลาผลิตทุกงาน (ไฟล์กลาง ใช้ร่วมกัน index.html + admin.html) ── เจ้าของสั่ง 2026-12-18
// ค่าที่ใช้จริง = ค่าเริ่มต้น (def) ในไฟล์นี้ ทับด้วยค่าที่เจ้าของ "เผยแพร่" จากหลังบ้าน แท็บ 🛠 แก้ไขงานปริ้น
//   ฐานข้อมูล: ตาราง price_config (id=1) — data = { v:1, set:{ คีย์: ตัวเลข }, off:[ประเภท Pro ที่ซ่อน] }
//              temp = ช่วงบวก/ลดเวลาผลิตชั่วคราว [{ std, pro, from, until }] (มีผลทันที ไม่ต้องเผยแพร่)
//   ไม่มีตาราง/โหลดไม่ได้/ค่าผิดรูป = ใช้ค่าเริ่มต้นในไฟล์นี้ (ราคาเท่าเดิมเป๊ะ) — ค่าทุกตัวถูกตรวจก่อนใช้เสมอ
// ⚠️ เปลี่ยนชื่อคีย์ห้ามทำ (ค่าที่เจ้าของเผยแพร่ไว้จะหลุด) · SQL get_queue_load2 อ่านคีย์ st.* ด้วย — แก้ต้องแก้คู่
// ⚠️ ไฟล์นี้โหลดตรง ไม่ผ่าน Babel — ห้ามใช้ ?? / ?. (เบราว์เซอร์เก่าในแอป LINE พัง)
(function(){
  'use strict';
  function I(k, label, def, u, per, o){ var x = { k: k, label: label, def: def, u: u, per: per || '' }; if (o) for (var p in o) x[p] = o[p]; return x; }
  var SZ = ['A4', 'A3', 'A2', 'A1', 'A0'];
  var B = 'บาท', M = 'นาที';
  var STD_TIME_NOTE = 'ใช้ร่วมกันทุกงาน Standard (ขาวดำ + สี) — แก้ที่ไหนก็เปลี่ยนทั้งคู่';
  var STD_TIME = [{ t: 'เวลาผลิตงาน Standard', note: STD_TIME_NOTE, items: [
    I('st.blk', 'นับเป็น 1 รอบ ทุก ๆ', 150, 'หน้า', '', { int: 1, min: 10, max: 5000 }),
    I('st.per', 'เวลาต่อ 1 รอบ (งานปกติ)', 60, M, '/รอบ', { int: 1 }),
    I('st.base', 'เวลาเตรียมงาน บวกทุกออเดอร์ (งานปกติ)', 30, M, '', { int: 1, zero: 1 })
  ] }];
  // งานทั้งหมด (ลำดับ = ลำดับในหน้าแก้ไข) — price/time = กลุ่มช่องกรอก · sizes = ปุ่มขนาดในตัวอย่างลูกค้า
  var JOBS = [
    { id: 'bw', tier: 'std', icon: '⚫', name: 'พิมพ์ขาวดำ', price: [
      { t: 'ราคาต่อหน้า — ลดอัตโนมัติตามจำนวนหน้ารวมทั้งงาน', items: [
        I('bw.r1', 'ขั้นที่ 1 (หน้าแรก ๆ)', 1, B, '/หน้า'),
        I('bw.r2', 'ขั้นที่ 2', 0.75, B, '/หน้า'),
        I('bw.r3', 'ขั้นที่ 3 (หน้าเยอะ)', 0.5, B, '/หน้า')] },
      { t: 'จุดเปลี่ยนขั้น — กลางวัน', items: [
        I('bw.d1', 'เข้าขั้นที่ 2 เมื่อเกิน', 75, 'หน้า', '', { int: 1, min: 1 }),
        I('bw.d2', 'เข้าขั้นที่ 3 เมื่อเกิน', 150, 'หน้า', '', { int: 1, min: 1 })] },
      { t: 'จุดเปลี่ยนขั้น — กลางคืน 22:00–06:00', items: [
        I('bw.n1', 'เข้าขั้นที่ 2 เมื่อเกิน', 100, 'หน้า', '', { int: 1, min: 1 }),
        I('bw.n2', 'เข้าขั้นที่ 3 เมื่อเกิน', 200, 'หน้า', '', { int: 1, min: 1 })] },
      { t: 'หน้าพื้นสีเต็ม (เช่น สไลด์) — ราคาเดียว ไม่มีขั้นลด', items: [
        I('slide', 'หน้าพื้นสีเต็ม', 3, B, '/หน้า')] }
    ], time: STD_TIME },
    { id: 'color', tier: 'std', icon: '🎨', name: 'พิมพ์สี', price: [
      { t: 'พิมพ์หน้าเดียว — ต่อหน้า', items: [
        I('col.l', 'สีน้อย', 5, B, '/หน้า'),
        I('col.h', 'สีเยอะ', 7, B, '/หน้า')] },
      { t: 'พิมพ์หน้า-หลัง — ต่อแผ่น (1 แผ่น = 2 หน้า)', items: [
        I('col.l2', 'สีน้อย', 7, B, '/แผ่น'),
        I('col.h2', 'สีเยอะ', 10, B, '/แผ่น')] },
      { t: 'กระดาษโฟโต้ — ราคาเหมา ไม่คิดตามปริมาณสี', items: [
        I('photo', 'กระดาษโฟโต้', 25, B, '/หน้า')] }
    ], time: STD_TIME },
    { id: 'bind', tier: 'std', icon: '📘', name: 'เข้าเล่ม (สันห่วง · เทปผ้า · สันกาว)', price: [
      { t: 'ราคาต่อเล่ม ตามความหนา (นับแผ่นกระดาษจริง)', items: [
        I('bind.b', 'ไม่เกิน 99 แผ่น', 40, B, '/เล่ม'),
        I('bind.m', '100–199 แผ่น', 70, B, '/เล่ม'),
        I('bind.s', 'ทุก ๆ 100 แผ่นถัดไป บวกอีก', 30, B, '', { zero: 1 })] }
    ], time: [{ t: 'เวลาเพิ่มเมื่อมีไฟล์เข้าเล่ม (ทั้งงานปกติและงานด่วน)', items: [
        I('st.bind', 'เข้าเล่ม บวกเวลา', 30, M, '', { int: 1, zero: 1 })] }] },
    { id: 'fee', tier: 'std', icon: '🌙', name: 'ค่าบริการเสริม (กลางคืน · งานด่วน)', price: [
      { t: 'บวกต่อออเดอร์', items: [
        I('fee.night', 'ค่าบริการกลางคืน 22:00–06:00', 19, B, '/ออเดอร์', { zero: 1 }),
        I('fee.exp', 'งานด่วน (Express)', 20, B, '/ออเดอร์', { zero: 1 })] }
    ], time: [{ t: 'งานด่วน — ไม่ต่อคิว ไม่บวกเวลาเตรียมงาน', items: [
        I('st.exp', 'เวลาต่อ 1 รอบ (งานด่วน)', 45, M, '/รอบ', { int: 1 })] }] },
    { id: 'poster', tier: 'pro', icon: '🖼️', name: 'โปสเตอร์', sizes: SZ, price: [
      { t: 'ราคาต่อแผ่น (พิมพ์หน้าเดียว · หน้า-หลังคิด ×2)', items: SZ.map(function(s){ return I('poster.' + s, s, { A4: 25, A3: 50, A2: 125, A1: 250, A0: 500 }[s], B, '/แผ่น'); }) }
    ], time: [{ t: 'นาทีต่อแผ่น', items: SZ.map(function(s){ return I('tp.poster.' + s, s, { A4: 45, A3: 45, A2: 60, A1: 90, A0: 120 }[s], M, '/แผ่น', { int: 1 }); }) }] },
    { id: 'plate', tier: 'pro', icon: '🪧', name: 'บอร์ด', sizes: SZ, price: [
      { t: 'ราคาต่อแผ่น (รวมติดบอร์ดแล้ว)', items: SZ.map(function(s){ return I('plate.' + s, s, { A4: 38, A3: 75, A2: 150, A1: 300, A0: 600 }[s], B, '/แผ่น'); }) }
    ], time: [{ t: 'นาทีต่อแผ่น', items: SZ.map(function(s){ return I('tp.plate.' + s, s, { A4: 60, A3: 60, A2: 90, A1: 120, A0: 180 }[s], M, '/แผ่น', { int: 1 }); }) }] },
    { id: 'vinyl', tier: 'pro', icon: '🎌', name: 'ไวนิล', price: [
      { t: 'ราคาต่อตารางเมตร', items: [I('vinyl', 'ไวนิล', 150, B, '/ตร.ม.')] }
    ], time: [{ t: 'เวลาผลิต (ไฟล์ละ 1 งาน)', items: [I('tp.vinyl', 'ต่องาน', 90, M, '/งาน', { int: 1 })] }] },
    { id: 'postcard', tier: 'pro', icon: '💌', name: 'Postcard', price: [
      { t: 'ราคาต่อแผ่น A3 (9 ใบ) — หน้า-หลังคิด ×2', items: [I('postcard', 'ต่อแผ่น (หน้าเดียว)', 50, B, '/แผ่น')] }
    ], time: [{ t: 'นาทีต่อแผ่น', items: [I('tp.postcard', 'ต่อแผ่น', 90, M, '/แผ่น', { int: 1 })] }] },
    { id: 'foldbook', tier: 'pro', icon: '📖', name: 'พับครึ่ง (เข้าเล่ม/เมนู)', price: [
      { t: 'ราคาต่อหน้าเอกสาร ตามขนาดเล่ม', items: [
        I('fold.A4', 'เล่ม A5 (พับจาก A4)', 12.5, B, '/หน้า'),
        I('fold.A3', 'เล่ม A4 (พับจาก A3)', 25, B, '/หน้า'),
        I('fold.A2', 'เล่ม A3 (พับจาก A2)', 50, B, '/หน้า')] },
      { t: 'เข้าเล่ม', items: [I('fold.bind', 'เข้าเล่ม', 20, B, '/เล่ม', { zero: 1 })] }
    ], time: [{ t: 'นาทีต่อแผ่นพับ (1 แผ่น = 4 หน้า)', items: [I('tp.foldbook', 'ต่อแผ่นพับ', 90, M, '/แผ่น', { int: 1 })] }] },
    { id: 'portfolio', tier: 'pro', icon: '📁', name: 'Portfolio', price: [
      { t: 'ราคาต่อแผ่น (A3 พับครึ่ง พิมพ์+เคลือบ)', items: [
        I('port.one', 'พิมพ์หน้าเดียว', 50, B, '/แผ่น'),
        I('port.two', 'พิมพ์หน้า-หลัง', 100, B, '/แผ่น')] },
      { t: 'ตัวเลือกเสริม', items: [I('port.staple', 'เย็บเล่ม', 20, B, '/ชุด', { zero: 1 })] }
    ], time: [{ t: 'นาทีต่อแผ่น', items: [I('tp.portfolio', 'ต่อแผ่น', 60, M, '/แผ่น', { int: 1 })] }] },
    { id: 'sticker', tier: 'pro', icon: '🏷️', name: 'สติ๊กเกอร์', price: [
      { t: 'PP — ต่อแผ่น 13"×19" (ลดอัตโนมัติตามจำนวนแผ่นรวม)', items: [
        I('stk.pp', '1–49 แผ่น', 50, B, '/แผ่น'),
        I('stk.pp50', 'ตั้งแต่ 50 แผ่น', 35, B, '/แผ่น'),
        I('stk.pp100', 'ตั้งแต่ 100 แผ่น', 33, B, '/แผ่น')] },
      { t: 'PVC — ต่อตารางเมตร', items: [I('stk.pvc', 'PVC', 550, B, '/ตร.ม.')] }
    ], time: [{ t: 'นาทีต่อแผ่น/ตร.ม.', items: [I('tp.sticker', 'ต่อแผ่น', 90, M, '/แผ่น', { int: 1 })] }] },
    { id: 'namecard', tier: 'pro', icon: '💳', name: 'นามบัตร', price: [
      { t: 'ราคาต่อ 100 ใบ', items: [
        I('card.one', 'พิมพ์หน้าเดียว', 250, B, '/100 ใบ'),
        I('card.two', 'พิมพ์หน้า-หลัง', 450, B, '/100 ใบ')] }
    ], time: [{ t: 'นาทีต่อ 100 ใบ', items: [I('tp.namecard', 'ต่อ 100 ใบ', 90, M, '/100 ใบ', { int: 1 })] }] },
    { id: 'standee', tier: 'pro', icon: '🧍', name: 'Standy (สแตนดี้)', price: [
      { t: 'ราคาต่อชิ้น (60×120 ซม.)', items: [
        I('standee.base', 'แบบธรรมดา', 380, B, '/ชิ้น'),
        I('standee.stand', 'ใส่ขาตั้ง', 480, B, '/ชิ้น')] }
    ], time: [{ t: 'นาทีต่อชิ้น', items: [I('tp.standee', 'ต่อชิ้น', 90, M, '/ชิ้น', { int: 1 })] }] },
    { id: 'blueprint', tier: 'pro', icon: '📐', name: 'พิมพ์สีขาวดำขนาดใหญ่ (แบบแปลน)', sizes: ['A3', 'A2', 'A1'], price: [
      { t: 'ราคาต่อแผ่น (80 แกรม)', items: ['A3', 'A2', 'A1'].map(function(s){ return I('bp.' + s, s, { A1: 40, A2: 20, A3: 5 }[s], B, '/แผ่น'); }) }
    ], time: [{ t: 'นาทีต่อแผ่น', items: [I('tp.blueprint', 'ต่อแผ่น', 90, M, '/แผ่น', { int: 1 })] }] },
    { id: 'proopt', tier: 'pro', icon: '✨', name: 'ตัวเลือกเสริมงาน Pro (ใช้ร่วมกัน)', noHide: 1, price: [
      { t: 'เคลือบ — ต่อแผ่น (โปสเตอร์ A4 · บอร์ด A4/A3 · พับครึ่ง)', items: [
        I('lam.one', 'เคลือบหน้าเดียว', 5, B, '/แผ่น', { zero: 1 }),
        I('lam.two', 'เคลือบหน้า-หลัง / ฟิล์มแข็ง', 10, B, '/แผ่น', { zero: 1 })] },
      { t: 'กระดาษพิเศษ (โปสเตอร์ · บอร์ด)', items: [I('special', 'กระดาษพิเศษ', 5, B, '/แผ่น', { zero: 1 })] }
    ], time: [{ t: 'เวลาเพิ่มเมื่อเลือกเคลือบ', items: [I('tp.lam', 'เคลือบ บวกเวลา', 15, M, '/งาน', { int: 1, zero: 1 })] }] }
  ];
  var ITEMS = {}, ORDER = [];
  JOBS.forEach(function(j){ ['price', 'time'].forEach(function(kind){ (j[kind] || []).forEach(function(g){ g.items.forEach(function(it){
    if (!ITEMS[it.k]) { it.job = j.id; it.kind = kind; ITEMS[it.k] = it; ORDER.push(it.k); }
    if (it.max == null) it.max = kind === 'time' ? 2880 : it.u === B ? 100000 : 100000;
    if (it.min == null) it.min = 0;
  }); }); }); });
  var PRO_KEYS = JOBS.filter(function(j){ return j.tier === 'pro' && !j.noHide; }).map(function(j){ return j.id; });

  // แปลงข้อความที่พิมพ์ → ตัวเลข (รับ "1,200" "12.5" " 30 ") · ไม่ใช่ตัวเลข = NaN
  function num(x){ if (typeof x === 'number') return x; var s = String(x == null ? '' : x).replace(/[,\s฿]/g, ''); return /^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : NaN; }
  // ตรวจช่องเดียว → '' = ผ่าน · ข้อความ = เหตุผลที่ใช้ไม่ได้
  function check(k, raw){
    var it = ITEMS[k]; if (!it) return 'ไม่รู้จักช่องนี้';
    var v = num(raw);
    if (raw === '' || raw == null) return 'ยังไม่ได้กรอก';
    if (!isFinite(v)) return 'ต้องเป็นตัวเลขเท่านั้น';
    if (v < 0) return 'ติดลบไม่ได้';
    if (v === 0 && !it.zero) return 'ใส่ 0 ไม่ได้';
    if (it.int && Math.round(v) !== v) return 'ต้องเป็นเลขจำนวนเต็ม';
    if (!it.int && Math.round(v * 100) !== Math.round(v * 100 * 1000) / 1000) return 'ทศนิยมได้ไม่เกิน 2 ตำแหน่ง';
    if (v < it.min) return 'ต้องไม่น้อยกว่า ' + it.min;
    if (v > it.max) return 'มากเกินไป (สูงสุด ' + it.max + ')';
    return '';
  }
  // ตรวจความสัมพันธ์ข้ามช่อง (V = ค่าครบทุกคีย์) → { คีย์: เหตุผล }
  function cross(V){
    var e = {};
    if (!(V['bw.d1'] < V['bw.d2'])) e['bw.d2'] = 'ต้องมากกว่าจุดเข้าขั้นที่ 2 (' + V['bw.d1'] + ')';
    if (!(V['bw.n1'] < V['bw.n2'])) e['bw.n2'] = 'ต้องมากกว่าจุดเข้าขั้นที่ 2 (' + V['bw.n1'] + ')';
    return e;
  }
  function defaults(){ var V = {}; ORDER.forEach(function(k){ V[k] = ITEMS[k].def; }); return V; }
  // ค่าครบทุกคีย์ = ค่าเริ่มต้น ทับด้วย set (เฉพาะค่าที่ผ่านการตรวจ) — คู่ที่ขัดกันถอยกลับค่าเริ่มต้นทั้งคู่
  function full(set){
    var V = defaults();
    if (set && typeof set === 'object') for (var k in set) if (ITEMS[k] && !check(k, set[k])) V[k] = num(set[k]);
    var e = cross(V);
    if (e['bw.d2']) { V['bw.d1'] = ITEMS['bw.d1'].def; V['bw.d2'] = ITEMS['bw.d2'].def; }
    if (e['bw.n2']) { V['bw.n1'] = ITEMS['bw.n1'].def; V['bw.n2'] = ITEMS['bw.n2'].def; }
    return V;
  }
  function cleanOff(off){ return Array.isArray(off) ? off.filter(function(k, i){ return PRO_KEYS.indexOf(k) >= 0 && off.indexOf(k) === i; }) : []; }
  function cleanTemp(t){
    if (!Array.isArray(t)) return [];
    return t.filter(function(w){ return w && isFinite(w.from) && isFinite(w.until) && w.until > w.from; }).map(function(w){
      var c = function(x){ x = Math.round(+x || 0); return Math.max(-240, Math.min(1440, x)); };
      return { std: c(w.std), pro: c(w.pro), from: +w.from, until: +w.until };
    }).slice(-60);
  }

  // ── สูตรที่ใช้ร่วมกัน (V ไม่ส่ง = ค่าที่ใช้อยู่ตอนนี้) ──
  function cur(V){ return V || MPP.v; }
  // เรทขาวดำต่อหน้า ตามจำนวนหน้ารวม (กลางคืนจุดเปลี่ยนขั้นขยับขึ้น)
  function bwRate(total, night, V){ V = cur(V); var a = night ? V['bw.n1'] : V['bw.d1'], b = night ? V['bw.n2'] : V['bw.d2']; return total > b ? V['bw.r3'] : total > a ? V['bw.r2'] : V['bw.r1']; }
  // ค่าเข้าเล่ม 1 เล่ม ตามแผ่นกระดาษจริง
  function bindPrice(sheets, V){ V = cur(V); return sheets < 100 ? V['bind.b'] : V['bind.m'] + V['bind.s'] * Math.floor((sheets - 100) / 100); }
  // เวลาผลิตงาน Standard (นาที) — n = จำนวนรอบ · ⚠️ ตรงกับ SQL get_queue_load2
  function stdEta(n, express, book, V){ V = cur(V); return (express ? n * V['st.exp'] : n * V['st.per'] + V['st.base']) + (book ? V['st.bind'] : 0); }
  // นาทีที่งานด่วนเร็วกว่าปกติ (จำกัด 3 รอบตามเกณฑ์เจ้าของ 2026-09-08)
  function expressSave(n, V){ V = cur(V); return Math.max(0, Math.min(3, n) * (V['st.per'] - V['st.exp']) + V['st.base']); }
  // ตารางนาทีงาน Pro รูปแบบเดิม (CONFIG.etaProMin / ETA_PRO_MIN)
  function etaPro(V){
    V = cur(V); var o = { plate: {}, poster: {} };
    SZ.forEach(function(s){ o.plate[s] = V['tp.plate.' + s]; o.poster[s] = V['tp.poster.' + s]; });
    ['postcard', 'foldbook', 'portfolio', 'sticker', 'namecard', 'vinyl', 'standee', 'blueprint'].forEach(function(k){ o[k] = V['tp.' + k]; });
    o.lamExtra = V['tp.lam'];
    return o;
  }
  // บวก/ลดเวลาชั่วคราว ณ เวลา ms (kind 'std' | 'pro') — ช่วงล่าสุดที่ครอบเวลานั้น
  function tempAt(ms, kind, list){
    var t = list || MPP.temp, r = 0;
    for (var i = 0; i < t.length; i++) if (ms >= t[i].from && ms < t[i].until) r = t[i][kind] || 0;
    return r;
  }
  function tempActive(list){ var t = list || MPP.temp, now = Date.now(); for (var i = t.length - 1; i >= 0; i--) if (now >= t[i].from && now < t[i].until) return t[i]; return null; }
  // ข้อความราคาที่ลูกค้าเห็น
  function baht(v){ return v < 1 ? Math.round(v * 100) + ' สต.' : '฿' + v; }
  function bwDesc(night, V){ V = cur(V); var a = night ? V['bw.n1'] : V['bw.d1'], b = night ? V['bw.n2'] : V['bw.d2']; return 'หน้าละ ' + baht(V['bw.r1']) + ' · เกิน ' + a + ' หน้า ' + baht(V['bw.r2']) + ' · เกิน ' + b + ' หน้า ' + baht(V['bw.r3']); }
  function bindSub(V){ V = cur(V); return 'เริ่ม ฿' + V['bind.b'] + ' (ไม่เกิน 99 แผ่น) · 100-199 แผ่น ฿' + V['bind.m'] + ' · +฿' + V['bind.s'] + ' ทุก 100 แผ่นถัดไป'; }
  function colorRange(V, dash){ V = cur(V); return V['col.l'] === V['col.h'] ? '฿' + V['col.l'] : '฿' + V['col.l'] + (dash || '-') + V['col.h']; }
  function fmt(k, v){ var it = ITEMS[k]; if (!it) return String(v); if (v == null || v === '' || !isFinite(num(v))) return '—'; v = num(v); return it.u === B ? '฿' + v + it.per : v + ' ' + it.u + it.per; }
  function hm(m){ m = Math.round(m); var s = m < 0 ? '−' : ''; m = Math.abs(m); return s + (m >= 60 ? Math.floor(m / 60) + ' ชม.' + (m % 60 ? ' ' + (m % 60) + ' น.' : '') : m + ' นาที'); }

  // ── ลองคิดราคา/เวลา ในหลังบ้าน (สูตรย่อให้ตรงกับหน้าลูกค้า — ไม่รวมค่าส่ง/คิว) ──
  // in: n = ช่องตัวเลข [คีย์, ป้าย, ค่าเริ่ม, หน่วย] · s = ปุ่มเลือก [คีย์, ป้าย, [[ค่า, ป้าย]...], ค่าเริ่ม]
  function ceil(x){ return Math.ceil(x - 1e-9); }
  var SAMPLE = {
    bw: { in: [['n', 'pages', 'จำนวนหน้ารวม', 100, 'หน้า'], ['s', 'night', 'สั่งตอน', [['0', 'กลางวัน'], ['1', 'กลางคืน']], '0']],
      price: function(V, x){ var r = bwRate(x.pages, x.night === '1', V), p = ceil(x.pages * r), f = x.night === '1' ? V['fee.night'] : 0; return { tot: p + f, how: x.pages + ' หน้า × ' + baht(r) + ' = ฿' + p + (f ? ' + ค่ากลางคืน ฿' + f : '') }; },
      time: function(V, x){ var n = Math.max(1, Math.ceil(x.pages / V['st.blk'])); return { min: stdEta(n, false, false, V), how: n + ' รอบ × ' + V['st.per'] + ' + ' + V['st.base'] + ' นาที' }; } },
    color: { in: [['n', 'pages', 'จำนวนหน้า', 10, 'หน้า'], ['s', 'heavy', 'ปริมาณสี', [['0', 'สีน้อย'], ['1', 'สีเยอะ']], '0'], ['s', 'sides', 'ด้านที่พิมพ์', [['1', 'หน้าเดียว'], ['2', 'หน้า-หลัง']], '1']],
      price: function(V, x){ var h = x.heavy === '1', d = x.sides === '2', r = d ? (h ? V['col.h2'] : V['col.l2']) / 2 : (h ? V['col.h'] : V['col.l']), p = ceil(x.pages * r); return { tot: p, how: d ? x.pages + ' หน้า (' + Math.ceil(x.pages / 2) + ' แผ่น) × ฿' + (h ? V['col.h2'] : V['col.l2']) + '/แผ่น' : x.pages + ' หน้า × ฿' + r }; },
      time: function(V, x){ var n = Math.max(1, Math.ceil(x.pages / V['st.blk'])); return { min: stdEta(n, false, false, V), how: n + ' รอบ × ' + V['st.per'] + ' + ' + V['st.base'] + ' นาที' }; } },
    bind: { in: [['n', 'sheets', 'ความหนาเล่ม', 50, 'แผ่น']],
      price: function(V, x){ return { tot: bindPrice(x.sheets, V), how: 'เล่มละ ' + x.sheets + ' แผ่น' }; },
      time: function(V, x){ return { min: stdEta(1, false, true, V), how: 'งานไม่เกิน ' + V['st.blk'] + ' หน้า + เข้าเล่ม ' + V['st.bind'] + ' นาที' }; } },
    fee: { in: [['s', 'night', 'กลางคืน', [['0', 'ไม่ใช่'], ['1', 'ใช่']], '1'], ['s', 'exp', 'งานด่วน', [['0', 'ไม่ใช่'], ['1', 'ใช่']], '1'], ['n', 'pages', 'จำนวนหน้า (ดูเวลา)', 150, 'หน้า']],
      price: function(V, x){ var a = x.night === '1' ? V['fee.night'] : 0, b = x.exp === '1' ? V['fee.exp'] : 0; return { tot: a + b, how: 'ค่ากลางคืน ฿' + a + ' + งานด่วน ฿' + b + ' (บวกจากค่าพิมพ์)' }; },
      time: function(V, x){ var n = Math.max(1, Math.ceil(x.pages / V['st.blk'])), e = x.exp === '1'; return { min: stdEta(n, e, false, V), how: e ? n + ' รอบ × ' + V['st.exp'] + ' นาที (ด่วน)' : n + ' รอบ × ' + V['st.per'] + ' + ' + V['st.base'] + ' นาที (ปกติ)' }; } },
    poster: { in: [['s', 'size', 'ขนาด', SZ.map(function(s){ return [s, s]; }), 'A3'], ['n', 'q', 'จำนวนแผ่น', 10, 'แผ่น'], ['s', 'sides', 'ด้านที่พิมพ์', [['1', 'หน้าเดียว'], ['2', 'หน้า-หลัง']], '1']],
      price: function(V, x){ var r = V['poster.' + x.size] * (x.sides === '2' ? 2 : 1); return { tot: ceil(r * x.q), how: '฿' + r + ' × ' + x.q + ' แผ่น' }; },
      time: function(V, x){ var p = V['tp.poster.' + x.size]; return { min: p * x.q, how: p + ' × ' + x.q + ' แผ่น' }; } },
    plate: { in: [['s', 'size', 'ขนาด', SZ.map(function(s){ return [s, s]; }), 'A3'], ['n', 'q', 'จำนวนแผ่น', 2, 'แผ่น']],
      price: function(V, x){ var r = V['plate.' + x.size]; return { tot: ceil(r * x.q), how: '฿' + r + ' × ' + x.q + ' แผ่น' }; },
      time: function(V, x){ var p = V['tp.plate.' + x.size]; return { min: p * x.q, how: p + ' × ' + x.q + ' แผ่น' }; } },
    vinyl: { in: [['n', 'q', 'ขนาดรวม', 2, 'ตร.ม.']],
      price: function(V, x){ return { tot: ceil(V.vinyl * x.q), how: '฿' + V.vinyl + ' × ' + x.q + ' ตร.ม.' }; },
      time: function(V){ return { min: V['tp.vinyl'], how: 'ไฟล์ละ 1 งาน' }; } },
    postcard: { in: [['n', 'q', 'จำนวนแผ่น', 3, 'แผ่น'], ['s', 'sides', 'ด้านที่พิมพ์', [['1', 'หน้าเดียว'], ['2', 'หน้า-หลัง']], '1']],
      price: function(V, x){ var r = V.postcard * (x.sides === '2' ? 2 : 1); return { tot: ceil(r * x.q), how: '฿' + r + ' × ' + x.q + ' แผ่น (' + x.q * 9 + ' ใบ)' }; },
      time: function(V, x){ return { min: V['tp.postcard'] * x.q, how: V['tp.postcard'] + ' × ' + x.q + ' แผ่น' }; } },
    foldbook: { in: [['s', 'size', 'ขนาดเล่ม', [['A4', 'A5'], ['A3', 'A4'], ['A2', 'A3']], 'A4'], ['n', 'pages', 'จำนวนหน้า', 8, 'หน้า'], ['n', 'q', 'จำนวนเล่ม', 2, 'เล่ม']],
      price: function(V, x){ var r = V['fold.' + x.size], b = V['fold.bind']; return { tot: ceil((x.pages * r + b) * x.q), how: '(' + x.pages + ' หน้า × ฿' + r + ' + เข้าเล่ม ฿' + b + ') × ' + x.q + ' เล่ม' }; },
      time: function(V, x){ var u = Math.max(1, Math.ceil(x.pages / 4)) * x.q; return { min: V['tp.foldbook'] * u, how: V['tp.foldbook'] + ' × ' + u + ' แผ่นพับ' }; } },
    portfolio: { in: [['n', 'q', 'จำนวนแผ่น', 5, 'แผ่น'], ['s', 'sides', 'ด้านที่พิมพ์', [['1', 'หน้าเดียว'], ['2', 'หน้า-หลัง']], '1'], ['s', 'staple', 'เย็บเล่ม', [['0', 'ไม่เย็บ'], ['1', 'เย็บ']], '0']],
      price: function(V, x){ var r = x.sides === '2' ? V['port.two'] : V['port.one'], st = x.staple === '1' ? V['port.staple'] : 0; return { tot: ceil(r * x.q + st), how: '฿' + r + ' × ' + x.q + ' แผ่น' + (st ? ' + เย็บ ฿' + st : '') }; },
      time: function(V, x){ return { min: V['tp.portfolio'] * x.q, how: V['tp.portfolio'] + ' × ' + x.q + ' แผ่น' }; } },
    sticker: { in: [['s', 't', 'เนื้อสติ๊กเกอร์', [['pp', 'PP'], ['pvc', 'PVC']], 'pp'], ['n', 'q', 'จำนวน', 10, 'แผ่น/ตร.ม.']],
      price: function(V, x){ if (x.t === 'pvc') return { tot: ceil(V['stk.pvc'] * x.q), how: '฿' + V['stk.pvc'] + ' × ' + x.q + ' ตร.ม.' }; var r = x.q >= 100 ? V['stk.pp100'] : x.q >= 50 ? V['stk.pp50'] : V['stk.pp']; return { tot: ceil(r * x.q), how: '฿' + r + ' × ' + x.q + ' แผ่น' }; },
      time: function(V, x){ return { min: V['tp.sticker'] * x.q, how: V['tp.sticker'] + ' × ' + x.q }; } },
    namecard: { in: [['s', 'qty', 'จำนวน', [['100', '100 ใบ'], ['200', '200 ใบ'], ['300', '300 ใบ']], '100'], ['s', 'sides', 'ด้านที่พิมพ์', [['1', 'หน้าเดียว'], ['2', 'หน้า-หลัง']], '1']],
      price: function(V, x){ var r = x.sides === '2' ? V['card.two'] : V['card.one'], u = +x.qty / 100; return { tot: ceil(r * u), how: '฿' + r + ' × ' + u + ' (ต่อ 100 ใบ)' }; },
      time: function(V, x){ var u = Math.ceil(+x.qty / 100); return { min: V['tp.namecard'] * u, how: V['tp.namecard'] + ' × ' + u }; } },
    standee: { in: [['s', 'stand', 'แบบ', [['0', 'ธรรมดา'], ['1', 'ใส่ขาตั้ง']], '0'], ['n', 'q', 'จำนวน', 1, 'ชิ้น']],
      price: function(V, x){ var r = x.stand === '1' ? V['standee.stand'] : V['standee.base']; return { tot: ceil(r * x.q), how: '฿' + r + ' × ' + x.q + ' ชิ้น' }; },
      time: function(V, x){ return { min: V['tp.standee'] * x.q, how: V['tp.standee'] + ' × ' + x.q + ' ชิ้น' }; } },
    blueprint: { in: [['s', 'size', 'ขนาด', [['A3', 'A3'], ['A2', 'A2'], ['A1', 'A1']], 'A1'], ['n', 'q', 'จำนวนแผ่น', 5, 'แผ่น']],
      price: function(V, x){ var r = V['bp.' + x.size]; return { tot: ceil(r * x.q), how: '฿' + r + ' × ' + x.q + ' แผ่น' }; },
      time: function(V, x){ return { min: V['tp.blueprint'] * x.q, how: V['tp.blueprint'] + ' × ' + x.q + ' แผ่น' }; } },
    proopt: { in: [['s', 'lam', 'เคลือบ', [['one', 'หน้าเดียว'], ['two', 'หน้า-หลัง']], 'one'], ['n', 'q', 'จำนวนแผ่น', 10, 'แผ่น']],
      price: function(V, x){ var r = x.lam === 'two' ? V['lam.two'] : V['lam.one']; return { tot: ceil(r * x.q), how: 'ค่าเคลือบ ฿' + r + ' × ' + x.q + ' แผ่น (บวกจากค่าพิมพ์)' }; },
      time: function(V){ return { min: V['tp.lam'], how: 'บวกครั้งเดียวต่องาน' }; } }
  };
  // ข้อความ/ปุ่มที่ลูกค้าเห็น (ตัวอย่างในหลังบ้าน) → [{ chips:[ป้าย...] } | { text }]
  function custView(id, V){
    V = cur(V); var j = null; JOBS.forEach(function(x){ if (x.id === id) j = x; });
    if (!j) return [];
    if (id === 'poster' || id === 'plate') return [{ label: 'ขนาด' + j.name, chips: SZ.map(function(s){ return s + ' ฿' + V[id + '.' + s]; }) }];
    if (id === 'blueprint') return [{ label: 'ขนาด', chips: ['A3', 'A2', 'A1'].map(function(s){ return s + ' ฿' + V['bp.' + s]; }) }];
    if (id === 'foldbook') return [{ label: 'ขนาดเล่ม', chips: [['A4', 'A5'], ['A3', 'A4'], ['A2', 'A3']].map(function(a){ return 'เล่ม ' + a[1] + ' ฿' + V['fold.' + a[0]] + '/หน้า'; }) }];
    if (id === 'namecard') return [{ label: 'จำนวน (หน้าเดียว)', chips: [100, 200, 300].map(function(n){ return n + ' ใบ ฿' + ceil(V['card.one'] * n / 100); }) }];
    if (id === 'portfolio') return [{ label: 'ด้านที่พิมพ์', chips: ['ด้านหน้าอย่างเดียว ฿' + V['port.one'] + '/แผ่น', 'หน้า-หลัง ฿' + V['port.two'] + '/แผ่น'] }];
    if (id === 'standee') return [{ label: 'แบบ', chips: ['ธรรมดา ฿' + V['standee.base'], 'ใส่ขาตั้ง ฿' + V['standee.stand']] }];
    if (id === 'bw') return [{ label: 'พิมพ์ขาวดำ', text: bwDesc(false, V) }, { label: 'กลางคืน 22:00–06:00', text: bwDesc(true, V) }, { label: 'หน้าพื้นสีเต็ม', text: '฿' + V.slide + '/หน้า' }];
    if (id === 'color') return [{ label: 'พิมพ์สี', text: colorRange(V) + '/หน้า ตามปริมาณสี สแกนให้อัตโนมัติ' }, { label: 'หน้า-หลัง', text: 'สีน้อยแผ่นละ ฿' + V['col.l2'] + ' · สีเยอะแผ่นละ ฿' + V['col.h2'] }, { label: 'กระดาษเสริม', chips: ['กระดาษปกติ', 'กระดาษโฟโต้ ฿' + V.photo + '/หน้า'] }];
    if (id === 'bind') return [{ label: 'เข้าเล่ม', text: bindSub(V) }];
    if (id === 'fee') return [{ label: 'ค่าบริการตอนกลางคืน', text: '+฿' + V['fee.night'] }, { label: 'งานด่วน', text: '+฿' + V['fee.exp'] }];
    if (id === 'vinyl') return [{ label: 'ไวนิล', text: '฿' + V.vinyl + '/ตร.ม.' }];
    if (id === 'postcard') return [{ label: 'Postcard', text: '฿' + V.postcard + '/แผ่น (9 ใบ) · หน้า-หลัง ฿' + V.postcard * 2 }];
    if (id === 'sticker') return [{ label: 'PP 13"×19"', text: '฿' + V['stk.pp'] + '/แผ่น · ≥50 แผ่น ฿' + V['stk.pp50'] + ' · ≥100 แผ่น ฿' + V['stk.pp100'] }, { label: 'PVC', text: '฿' + V['stk.pvc'] + '/ตร.ม.' }];
    if (id === 'proopt') return [{ label: 'เคลือบ', chips: ['เคลือบหน้าเดียว +฿' + V['lam.one'], 'เคลือบหน้า-หลัง +฿' + V['lam.two'], 'เคลือบฟิล์มแข็ง +฿' + V['lam.two']] }, { label: 'กระดาษพิเศษ', text: '+฿' + V.special + '/แผ่น' }];
    return [];
  }
  // สรุปราคา/เวลา 1 บรรทัดในหน้ารวม
  function summary(id, V){
    V = cur(V);
    var S = {
      bw: ['฿' + V['bw.r1'] + ' → ' + baht(V['bw.r3']) + '/หน้า (ลดตามจำนวน)', hm(V['st.per'] + V['st.base']) + ' / ' + V['st.blk'] + ' หน้า'],
      color: [colorRange(V) + '/หน้า · หน้า-หลัง ฿' + V['col.l2'] + '–' + V['col.h2'] + '/แผ่น', hm(V['st.per'] + V['st.base']) + ' / ' + V['st.blk'] + ' หน้า'],
      bind: ['เริ่ม ฿' + V['bind.b'] + '/เล่ม', '+' + hm(V['st.bind'])],
      fee: ['กลางคืน +฿' + V['fee.night'] + ' · ด่วน +฿' + V['fee.exp'], 'ด่วน ' + hm(V['st.exp']) + ' / ' + V['st.blk'] + ' หน้า'],
      poster: ['เริ่ม ฿' + V['poster.A4'] + '/แผ่น', 'เริ่ม ' + hm(V['tp.poster.A4']) + '/แผ่น'],
      plate: ['เริ่ม ฿' + V['plate.A4'] + '/แผ่น', 'เริ่ม ' + hm(V['tp.plate.A4']) + '/แผ่น'],
      vinyl: ['฿' + V.vinyl + '/ตร.ม.', hm(V['tp.vinyl']) + '/งาน'],
      postcard: ['฿' + V.postcard + '/แผ่น (9 ใบ)', hm(V['tp.postcard']) + '/แผ่น'],
      foldbook: ['เริ่ม ฿' + V['fold.A4'] + '/หน้า', hm(V['tp.foldbook']) + '/แผ่นพับ'],
      portfolio: ['฿' + V['port.one'] + '/แผ่น', hm(V['tp.portfolio']) + '/แผ่น'],
      sticker: ['PP ฿' + V['stk.pp'] + '/แผ่น · PVC ฿' + V['stk.pvc'] + '/ตร.ม.', hm(V['tp.sticker']) + '/แผ่น'],
      namecard: ['฿' + V['card.one'] + '/100 ใบ', hm(V['tp.namecard']) + '/100 ใบ'],
      standee: ['฿' + V['standee.base'] + ' · ขาตั้ง ฿' + V['standee.stand'], hm(V['tp.standee']) + '/ชิ้น'],
      blueprint: ['เริ่ม ฿' + V['bp.A3'] + '/แผ่น', hm(V['tp.blueprint']) + '/แผ่น'],
      proopt: ['เคลือบ +฿' + V['lam.one'] + '/+฿' + V['lam.two'] + ' · กระดาษพิเศษ +฿' + V.special, 'เคลือบ +' + hm(V['tp.lam'])]
    };
    return S[id] || ['', ''];
  }

  var LS = 'mp_prices';
  var MPP = {
    JOBS: JOBS, ITEMS: ITEMS, ORDER: ORDER, PRO_KEYS: PRO_KEYS, SAMPLE: SAMPLE,
    v: defaults(), set: {}, off: [], temp: [], at: null, ready: false,
    num: num, check: check, cross: cross, defaults: defaults, full: full, cleanOff: cleanOff, cleanTemp: cleanTemp,
    bwRate: bwRate, bindPrice: bindPrice, stdEta: stdEta, expressSave: expressSave, etaPro: etaPro,
    tempAt: tempAt, tempActive: tempActive, baht: baht, bwDesc: bwDesc, bindSub: bindSub, colorRange: colorRange,
    fmt: fmt, hm: hm, custView: custView, summary: summary,
    get: function(k){ return MPP.v[k]; },
    hidden: function(k){ return MPP.off.indexOf(k) >= 0; },
    // รับค่าที่เผยแพร่จากฐานข้อมูล (data, temp, updated_at) → ตรวจ+ใช้+จำไว้ในเครื่อง · คืน true ถ้าราคา/เวลา/ที่ซ่อนเปลี่ยน
    apply: function(data, temp, at, noCache){
      var d = data && typeof data === 'object' ? data : {};
      var set = {}, s = d.set && typeof d.set === 'object' ? d.set : {};
      for (var k in s) if (ITEMS[k] && !check(k, s[k])) set[k] = num(s[k]);
      var V = full(set), off = cleanOff(d.off), tp = cleanTemp(temp);
      var sig = JSON.stringify([V, off]), changed = sig !== JSON.stringify([MPP.v, MPP.off]);
      MPP.v = V; MPP.set = set; MPP.off = off; MPP.temp = tp; MPP.at = at || null; MPP.ready = true;
      if (!noCache) try { localStorage.setItem(LS, JSON.stringify({ data: { v: 1, set: set, off: off }, temp: tp, at: at || null })); } catch (e) {}
      return changed;
    }
  };
  // ใช้ค่าที่จำไว้ในเครื่องทันทีตอนเปิดเว็บ (ก่อนแอปวาดจอแรก) — ฐานข้อมูลตอบแล้วค่อยอัปเดตตามจริง
  try { var c = JSON.parse(localStorage.getItem(LS) || 'null'); if (c && c.data) MPP.apply(c.data, c.temp, c.at, true); MPP.ready = false; } catch (e) {}
  window.MPP = MPP;
})();
