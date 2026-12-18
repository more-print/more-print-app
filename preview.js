/* ── MORE PRINT · ตัวอย่างงานจริง (เจ้าของสั่ง 2026-12-18 · เลือกทำครบ 3 แบบ) ──────────────────────────────
   ตัววาดภาพตัวอย่างงาน 3 แบบจาก "สเปก" (sp) ที่ index.html สร้างให้ (pvSpec) — ไฟล์นี้ไม่รู้จัก state/React เลย
     A real  = ภาพเสมือนจริง (วางงานบนโต๊ะ/ผนัง/หน้าร้าน + คนสูง 165 ซม. ยืนเทียบงานใหญ่)
     B size  = เทียบขนาดจริงบนกระดาษกราฟ (เทียบบัตร ATM / กระดาษ A4 / คน)
     C sheet = ดูทีละแผ่นแบบที่ออกจากเครื่องพิมพ์ (หน้า-หลัง · หลายหน้า/แผ่น · เรียงหน้าเล่มพับ · เส้นตัด/ไดคัท · เขตปลอดภัย)
   คืนค่าเป็นสตริง HTML (index.html ใส่ผ่าน dangerouslySetInnerHTML) — ข้อความทั้งหมดมาจากไฟล์นี้เอง ห้ามใส่ชื่อไฟล์/ข้อความที่ลูกค้าพิมพ์ลงใน HTML
   sp: { k, n, ar, pg(i, hi), bw(i), sides, nup, orient, bind, copies, photo, color, size, lam, paper, board, stand, staple, qty, sqm, pbind, stk }
   ขนาดจริง (ซม.) อ้างอิงข้อความบนเว็บ: นามบัตร 5.5×8.8 · Postcard 4×6 นิ้ว 9 ใบ/แผ่น A3 · Standy 60×120 · สติ๊กเกอร์ PP แผ่น 13×19 นิ้ว / PVC 1 ตร.ม. */
(function () {
  var CSS = [
    '.mpv{position:relative;overflow:hidden;perspective:1100px;font-family:inherit;color:#121A2E;user-select:none;-webkit-user-select:none}',
    '.mpv *{box-sizing:border-box}',
    '.mpv-desk{background:radial-gradient(ellipse at 50% 35%,#f7f1e8 0%,#e7dccb 55%,#cdbca3 100%)}',
    '.mpv-desk::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(100deg,rgba(120,90,50,.035) 0 3px,transparent 3px 11px);pointer-events:none}',
    '.mpv-wall{background:linear-gradient(#f1ece3,#e6dfd2)}',
    '.mpv-floor{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#b99b78,#a5865f)}',
    '.mpv-floor::before{content:"";position:absolute;left:0;right:0;top:0;height:5px;background:#f8f5ef;box-shadow:0 2px 3px rgba(0,0,0,.12)}',
    '.mpv-out{background:linear-gradient(#cfe3f5 0%,#e9f1f8 45%,#d9d4c8 45%,#cfc8b9 100%)}',
    '.mpv-ab{position:absolute}',
    '.mpv-tilt{position:absolute;left:50%;top:50%;transform-style:preserve-3d}',
    '.mpv-sh{position:absolute;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.18)}',
    '.mpv-drop{box-shadow:0 18px 30px -8px rgba(60,40,10,.35),0 3px 6px rgba(0,0,0,.12)}',
    '.mpv-face{display:grid;background:#fff;position:relative}',
    '.mpv-cell{background-size:contain;background-repeat:no-repeat;background-position:center;min-width:0;min-height:0}',
    '.mpv-face.mpv-multi .mpv-cell{box-shadow:0 0 0 1px #ececec}',
    '.mpv-bw{filter:grayscale(1) contrast(1.05)}',
    '.mpv-ld{background-color:#eef0f4 !important;background-image:linear-gradient(100deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.75) 50%,rgba(255,255,255,0) 70%) !important;background-size:220% 100% !important;animation:mpvLd 1.3s linear infinite}',
    '@keyframes mpvLd{from{background-position:120% 0}to{background-position:-120% 0}}',
    '.mpv-staple{position:absolute;width:16px;height:3px;border-radius:2px;background:linear-gradient(#f2f2f2,#9a9a9a);transform:rotate(-45deg);box-shadow:0 1px 1px rgba(0,0,0,.35)}',
    '.mpv-ring{position:absolute;border:2.2px solid #2a2f3a;border-radius:50%}',
    '.mpv-hole{position:absolute;border-radius:50%;background:#cdbca3}',
    '.mpv-tape{position:absolute;left:0;top:0;bottom:0;background:repeating-linear-gradient(45deg,#1e2c5a 0 2px,#243569 2px 4px);box-shadow:inset -2px 0 3px rgba(0,0,0,.3)}',
    '.mpv-gloss{position:absolute;inset:0;pointer-events:none;background:linear-gradient(125deg,rgba(255,255,255,.5) 0%,rgba(255,255,255,0) 35%,rgba(255,255,255,.22) 60%,rgba(255,255,255,0) 80%)}',
    '.mpv-chips{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:5px;max-width:calc(100% - 20px);pointer-events:none}',
    '.mpv-chips.mpv-top{top:10px;bottom:auto}',
    '.mpv-chip{background:rgba(255,255,255,.93);border:1px solid rgba(0,0,0,.06);border-radius:99px;padding:3px 9px;font-size:11.5px;font-weight:700;line-height:1.35;color:#121A2E;box-shadow:0 1px 3px rgba(0,0,0,.08);white-space:nowrap}',
    '.mpv-chip.mpv-hl{background:#0B1E4A;color:#FADF29}',
    '.mpv-man{position:absolute;bottom:0;fill:rgba(28,36,64,.5)}',
    '.mpv-grid{background-color:#fbfcff}',
    '.mpv-dim{position:absolute;font-size:11px;font-weight:700;color:#3b4a6b;white-space:nowrap;line-height:1.2}',
    '.mpv-dh{position:absolute;height:0;border-top:1.2px solid #6b7aa0}',
    '.mpv-dh::before,.mpv-dh::after{content:"";position:absolute;top:-4px;height:7px;border-left:1.2px solid #6b7aa0}',
    '.mpv-dh::before{left:0}.mpv-dh::after{right:0}',
    '.mpv-dv{position:absolute;width:0;border-left:1.2px solid #6b7aa0}',
    '.mpv-dv::before,.mpv-dv::after{content:"";position:absolute;left:-4px;width:7px;border-top:1.2px solid #6b7aa0}',
    '.mpv-dv::before{top:0}.mpv-dv::after{bottom:0}',
    '.mpv-ref{position:absolute;border:1.5px dashed #9aa6c2;border-radius:3px;color:#7d89a8;font-weight:700;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.2;background:rgba(255,255,255,.6)}',
    '.mpv-scale{position:absolute;right:10px;top:9px;font-size:11px;color:#7d89a8;font-weight:700;background:rgba(255,255,255,.88);padding:2px 8px;border-radius:99px}',
    '.mpv-proof{background:#e9ecf2;display:flex;flex-direction:column}',
    '.mpv-row{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-content:center;align-items:flex-end;flex:1;padding:14px 12px 10px;min-height:0}',
    '.mpv-pair{display:flex;gap:4px;align-items:flex-end}',
    '.mpv-pl{font-size:10.5px;color:#55617d;font-weight:700;text-align:center;margin-top:4px;white-space:nowrap}',
    '.mpv-ps{position:relative;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.18)}',
    '.mpv-crop{position:absolute;border-color:#222;border-style:solid;border-width:0}',
    '.mpv-cut{position:absolute;border:1.3px dashed #e0218a}',
    '.mpv-fold{position:absolute;top:-6px;bottom:-6px;left:50%;border-left:1.5px dashed #e0218a}',
    '.mpv-pno{position:absolute;bottom:3px;font-size:9px;font-weight:700;color:#fff;background:rgba(0,79,214,.88);padding:0 5px;border-radius:5px;line-height:1.5}',
    '.mpv-sum{padding:8px 12px;background:#fff;border-top:1px solid #E7E6DA;font-size:12px;color:#3b4a6b;font-weight:700;line-height:1.5}',
    '.mpv-sum span{color:#83827A;font-weight:400}',
    '.mpv-safe{position:absolute;border:1.3px dashed #10b981;pointer-events:none}',
    '.mpv-band{position:absolute;top:0;bottom:0;background:rgba(224,33,138,.16)}',
    '.mpv-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;font-size:13px;font-weight:700;color:#55617d;line-height:1.6}'
  ].join('\n');
  try { var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); } catch (e) {}

  // ── ขนาดกระดาษ (ซม. แนวตั้ง) ──
  var SZ = { A5: [14.8, 21], A4: [21, 29.7], A3: [29.7, 42], A2: [42, 59.4], A1: [59.4, 84.1], A0: [84.1, 118.9] };
  var BOOK = { A4: 'A5', A3: 'A4', A2: 'A3' }; // พับครึ่ง: ขนาดกระดาษพิมพ์ → ขนาดเล่ม
  var STD_BIND = { none: '', corner: 'เย็บมุม', coil: 'สันห่วง', tape: 'เทปผ้า', glue: 'สันกาว' };
  var fmt = function (x) { return String(Math.round(x * 10) / 10).replace(/\.0$/, ''); };
  var px = function (x) { return (Math.round(x * 10) / 10) + 'px'; };
  var range = function (a, b) { var o = []; for (var i = a; i < b; i++) o.push(i); return o; };
  var land = function (d) { return d[0] > d[1]; };
  // ขนาดชิ้นงานตามทิศของหน้าไฟล์ (ar = กว้าง/สูง ของหน้าแรก): หน้าแนวนอน → หมุนขนาดเป็นแนวนอน
  var orientBy = function (d, ar) { var a = Math.min(d[0], d[1]), b = Math.max(d[0], d[1]); return ar > 1.02 ? [b, a] : [a, b]; };
  var MAN = function (h) { return '<svg class="mpv-man" viewBox="0 0 44 165" style="height:' + px(h) + ';width:' + px(h * 44 / 165) + '"><circle cx="22" cy="11" r="10"/><path d="M9 25 Q22 19 35 25 L40 82 L34 84 L31 52 L30 98 L32 165 L24 165 L22 104 L20 165 L12 165 L14 98 L13 52 L10 84 L4 82 Z"/></svg>'; };

  // div ที่มีรูปหน้า i: cls เสริม + style — จัดการ class กะพริบตอนยังไม่มีรูป + ขาวดำ
  function pdiv(sp, i, style, opt) {
    opt = opt || {};
    var u = (i >= 0 && i < sp.n) ? sp.pg(i, !!opt.hi) : '';
    var cls = (opt.cls || '') + (i < sp.n && !u ? ' mpv-ld' : '') + (i < sp.n && sp.bw(i) ? ' mpv-bw' : '');
    var b = i >= sp.n ? 'background:' + (opt.blank || '#fff') + ';' : u ? 'background:#fff url(&quot;' + u + '&quot;) center/' + (opt.fit || 'cover') + ' no-repeat;' : '';
    return '<div class="' + cls + '" style="' + b + style + '">' + (opt.inner || '') + '</div>';
  }
  function chips(list, top) {
    return '<div class="mpv-chips' + (top ? ' mpv-top' : '') + '">' + list.filter(Boolean).map(function (c) {
      return '<span class="mpv-chip' + (c.charAt(0) === '!' ? ' mpv-hl' : '') + '">' + c.replace(/^!/, '') + '</span>'; }).join('') + '</div>';
  }
  function scene(cls, w, h, body) { return '<div class="mpv ' + cls + '" style="width:' + px(w) + ';height:' + px(h) + '">' + body + '</div>'; }

  // ── เอกสาร Standard: จัดหน้าลงแผ่น A4 ตามหน้า/แผ่น + แนวกระดาษ ──
  // แนวกระดาษที่ลูกค้าเลือก = แนวของหน้าเอกสาร · 2 และ 6 หน้า/แผ่น พลิกแผ่นเป็นอีกแนว · 4 หน้า/แผ่น แนวเดิม
  function docLay(sp) {
    var pl = sp.orient === 'landscape', nup = sp.nup || 1;
    var sl = (nup === 2 || nup === 6) ? !pl : pl;
    var c = 1, r = 1;
    if (nup === 2) { c = sl ? 2 : 1; r = sl ? 1 : 2; }
    if (nup === 4) { c = 2; r = 2; }
    if (nup === 6) { c = sl ? 3 : 2; r = sl ? 2 : 3; }
    return { land: sl, c: c, r: r, ratio: sl ? 21 / 29.7 : 29.7 / 21 };
  }
  function docSheets(sp) {
    var nup = sp.nup || 1, faces = [], out = [];
    for (var i = 0; i < sp.n; i += nup) faces.push(range(i, Math.min(i + nup, sp.n)));
    for (var j = 0; j < faces.length; j += sp.sides) out.push({ f: faces[j], b: sp.sides === 2 ? (faces[j + 1] || []) : null });
    return out;
  }
  function docFace(sp, pages, w, hi) {
    var L = docLay(sp), h = w * L.ratio, multi = (sp.nup || 1) > 1;
    var pad = multi ? w * 0.035 : 0, gap = multi ? w * 0.025 : 0;
    var cells = pages.map(function (i) { return pdiv(sp, i, '', { cls: 'mpv-cell', fit: multi ? 'contain' : 'cover', hi: hi }); }).join('');
    return '<div class="mpv-face' + (multi ? ' mpv-multi' : '') + '" style="width:' + px(w) + ';height:' + px(h) + ';grid-template-columns:repeat(' + L.c + ',minmax(0,1fr));grid-template-rows:repeat(' + L.r + ',minmax(0,1fr));padding:' + px(pad) + ';gap:' + px(gap) + '">' + cells + '</div>';
  }
  function colorWord(sp) { return sp.color === 'bw' ? 'พิมพ์ขาวดำ' : sp.color === 'mix' ? 'สี+ขาวดำ' : 'พิมพ์สี'; }
  function docChips(sp) {
    var n = docSheets(sp).length;
    return chips([colorWord(sp), sp.photo ? 'กระดาษโฟโต้' : '', sp.sides === 2 ? 'หน้า-หลัง' : 'หน้าเดียว', sp.nup > 1 ? sp.nup + ' หน้า/แผ่น' : '', STD_BIND[sp.bind] || '',
      '!' + sp.n + ' หน้า = ' + n + ' แผ่น' + (sp.copies > 1 ? ' × ' + sp.copies + ' ชุด' : '')]);
  }

  // ── ขนาดชิ้นงานจริง (ซม.) ของงานแต่ละประเภท ──
  function dims(sp) {
    var ar = sp.ar || 0.707;
    switch (sp.k) {
      case 'doc': { var L = docLay(sp); return L.land ? [29.7, 21] : [21, 29.7]; }
      case 'poster': case 'plate': return orientBy(SZ[sp.size] || SZ.A4, ar);
      case 'blueprint': { var d = SZ[sp.size] || SZ.A1; return sp.orient === 'landscape' ? [d[1], d[0]] : [d[0], d[1]]; }
      case 'vinyl': { var a = Math.max(1, sp.sqm || 1) * 10000, ww = Math.sqrt(a * ar); return [ww, a / ww]; }
      case 'postcard': return orientBy([10.16, 15.24], ar);
      case 'namecard': return orientBy([5.5, 8.8], ar);
      case 'standee': return [60, 120];
      case 'foldbook': return SZ[BOOK[sp.size] || 'A5'];
      case 'portfolio': return SZ.A4;
      case 'sticker': return sp.stk && sp.stk.w > 0 && sp.stk.h > 0 ? [sp.stk.w, sp.stk.h] : [5, 5];
    }
    return [21, 29.7];
  }
  function sizeWord(sp) {
    var d = dims(sp);
    switch (sp.k) {
      case 'poster': return 'โปสเตอร์ ' + sp.size;
      case 'plate': return 'บอร์ด ' + sp.size;
      case 'blueprint': return 'ขาวดำ ' + sp.size;
      case 'vinyl': return 'ไวนิล ' + (sp.sqm || 1) + ' ตร.ม.';
      case 'postcard': return 'Postcard 4×6 นิ้ว';
      case 'namecard': return 'นามบัตร 5.5×8.8 ซม.';
      case 'standee': return 'Standy 60×120 ซม.';
      case 'foldbook': return 'เล่ม ' + (BOOK[sp.size] || 'A5');
      case 'portfolio': return 'Portfolio A4';
      case 'sticker': return 'สติ๊กเกอร์ ' + fmt(d[0]) + '×' + fmt(d[1]) + ' ซม.';
    }
    return 'A4';
  }
  var bookPages = function (sp) { return Math.max(4, Math.ceil(sp.n / 4) * 4); };

  // ═══════════ แบบ A: ภาพเสมือนจริง ═══════════
  function A(sp, w, h) {
    switch (sp.k) {
      case 'doc': return A_doc(sp, w, h);
      case 'poster': case 'plate': return (sp.size === 'A4' || sp.size === 'A3') ? A_flat(sp, w, h) : A_wall(sp, w, h);
      case 'blueprint': return A_roll(sp, w, h);
      case 'vinyl': return A_vinyl(sp, w, h);
      case 'postcard': return A_cards(sp, w, h);
      case 'namecard': return A_cards(sp, w, h);
      case 'foldbook': case 'portfolio': return A_book(sp, w, h);
      case 'sticker': return A_sticker(sp, w, h);
      case 'standee': return A_standee(sp, w, h);
    }
    return '';
  }
  function A_doc(sp, w, h) {
    var L = docLay(sp), sw = Math.min(L.land ? w * 0.5 : w * 0.34, (h * 0.92) / L.ratio / 1.05), sh = sw * L.ratio;
    var shs = docSheets(sp), book = sp.bind === 'glue' || sp.bind === 'tape';
    var nUnder = book ? 9 : Math.min(4, shs.length - 1), under = '';
    for (var i = nUnder; i >= 1; i--) {
      var off = book ? i * 1.1 : i * 2.2;
      under += '<div class="mpv-sh" style="width:' + px(sw) + ';height:' + px(sh) + ';left:' + px(-sw / 2 + (book ? 0 : off * .6)) + ';top:' + px(-sh / 2 + off) + ';background:' + (sp.bind === 'coil' && i === nUnder ? '#1c2a55' : '#fbfbf8') + ';transform:translateZ(' + (-i) + 'px) rotate(' + (book ? 0 : (i % 2 ? 1.2 : -1.4)) + 'deg)"></div>';
    }
    var deco = '';
    if (sp.bind === 'corner') deco += '<i class="mpv-staple" style="left:' + px(sw * .035) + ';top:' + px(sw * .05) + '"></i>';
    if (sp.bind === 'coil') {
      var nr = Math.max(6, Math.round(sh / (sw * 0.052))), gap = sh / nr;
      for (var k = 0; k < nr; k++) deco += '<i class="mpv-hole" style="width:' + px(sw * .022) + ';height:' + px(sw * .022) + ';left:' + px(sw * .03) + ';top:' + px(k * gap + gap / 2 - sw * .011) + '"></i><i class="mpv-ring" style="width:' + px(sw * .07) + ';height:' + px(sw * .032) + ';left:' + px(-sw * .035) + ';top:' + px(k * gap + gap / 2 - sw * .016) + '"></i>';
    }
    if (sp.bind === 'tape') deco += '<i class="mpv-tape" style="width:' + px(sw * .085) + '"></i>';
    if (sp.bind === 'glue') deco += '<i class="mpv-ab" style="left:0;top:0;bottom:0;width:' + px(sw * .03) + ';background:linear-gradient(90deg,rgba(0,0,0,.25),rgba(0,0,0,0))"></i>';
    if (sp.photo || sp.bind === 'coil' || sp.bind === 'tape') deco += '<i class="mpv-gloss"></i>';
    var top = '<div class="mpv-sh mpv-drop" style="width:' + px(sw) + ';height:' + px(sh) + ';left:' + px(-sw / 2) + ';top:' + px(-sh / 2) + '">' + docFace(sp, shs[0].f, sw, true) + deco + '</div>';
    return scene('mpv-desk', w, h, '<div class="mpv-tilt" style="transform:translate(0,-4%) rotateX(38deg) rotateZ(-12deg)">' + under + top + '</div>' + docChips(sp));
  }
  function proChips(sp, extra) {
    var d = dims(sp);
    return [sizeWord(sp), sp.k === 'vinyl' || sp.k === 'standee' || sp.k === 'namecard' || sp.k === 'postcard' || sp.k === 'sticker' ? '' : fmt(d[0]) + '×' + fmt(d[1]) + ' ซม.'].concat(extra || []);
  }
  function lamWord(sp) { return sp.lam === 'one' ? 'เคลือบหน้าเดียว' : sp.lam === 'two' ? (sp.film === 'hard' ? 'เคลือบฟิล์มแข็ง' : 'เคลือบหน้า-หลัง') : ''; }
  function paperWord(sp) { return sp.k !== 'poster' ? '' : sp.paper === 'photo' ? 'กระดาษโฟโต้' : sp.paper === 'pp' ? 'พีพีฟิล์ม' : 'กระดาษอาร์ต'; }
  function boardWord(sp) { return sp.k !== 'plate' ? '' : sp.board === 'foam' ? 'โฟมบอร์ด' : sp.board === 'future' ? 'ฟิวเจอร์บอร์ด' : 'ติดบอร์ด'; }
  var glossy = function (sp) { return sp.lam && sp.lam !== 'none' || sp.paper === 'photo' || sp.paper === 'pp'; };
  function A_flat(sp, w, h) {
    var d = dims(sp), sw = Math.min(w * (land(d) ? 0.52 : 0.36), h * 0.74 / (d[1] / d[0]) / 1.05), sh = sw * d[1] / d[0];
    var th = sp.k === 'plate' ? 4 : 0;
    var body = pdiv(sp, 0, 'position:absolute;width:' + px(sw) + ';height:' + px(sh) + ';left:' + px(-sw / 2) + ';top:' + px(-sh / 2) + (th ? ';box-shadow:' + th + 'px ' + th + 'px 0 #f3f3f0,' + (th + 1) + 'px ' + (th + 1) + 'px 0 #cfcac0,0 18px 30px -8px rgba(60,40,10,.35)' : ''),
      { cls: th ? '' : 'mpv-drop', hi: true, inner: glossy(sp) ? '<i class="mpv-gloss"></i>' : '' });
    var back = sp.sides === 2 ? pdiv(sp, Math.min(1, sp.n - 1), 'position:absolute;width:' + px(sw) + ';height:' + px(sh) + ';left:' + px(-sw * 0.25) + ';top:' + px(-sh * 0.55) + ';transform:rotate(-12deg)', { cls: 'mpv-drop' }) : '';
    return scene('mpv-desk', w, h, '<div class="mpv-tilt" style="transform:translate(0,-4%) rotateX(38deg) rotateZ(10deg)">' + back + body + '</div>' +
      chips(proChips(sp, [paperWord(sp), boardWord(sp), lamWord(sp), sp.sides === 2 ? 'หน้า-หลัง' : '', sp.copies > 1 ? '!× ' + sp.copies + ' แผ่น' : ''])));
  }
  // topCm = จุดสูงสุดในฉาก (ซม. จากพื้น) — เผื่อที่ 64px บนสุดให้ป้ายข้อมูล ไม่ทับงาน/หัวคน
  function wallScale(h, needCm, floorFrac, topCm) { var fy = h * (1 - floorFrac); return { fy: fy, pc: Math.min(fy / needCm, topCm ? (fy - 64) / topCm : 1e9) }; }
  function A_wall(sp, w, h) {
    var d = dims(sp), view = Math.max(230, 150 + d[1] / 2 + 50), ws = wallScale(h, view, 0.13, Math.max(165, 150 + d[1] / 2)), fy = ws.fy, pc = Math.min(ws.pc, (w * 0.62) / d[0]);
    var iw = d[0] * pc, ih = d[1] * pc, cx = (w - 104 * pc) / 2, cy = fy - 150 * pc, board = sp.k === 'plate', manX = cx + iw / 2 + 60 * pc;
    var th = board ? Math.max(3, 0.5 * pc * 3) : 0;
    var item = pdiv(sp, 0, 'position:absolute;left:' + px(cx - iw / 2) + ';top:' + px(cy - ih / 2) + ';width:' + px(iw) + ';height:' + px(ih) + ';box-shadow:' + (board ? th + 'px ' + th + 'px 0 #f3f3f0,' + (th + 1) + 'px ' + (th + 1) + 'px 0 #d6d3cb,10px 18px 26px -6px rgba(0,0,0,.35)' : '4px 10px 18px -4px rgba(0,0,0,.35)'),
      { hi: true, inner: glossy(sp) ? '<i class="mpv-gloss"></i>' : '' });
    if (!board) item += '<i class="mpv-ab" style="left:' + px(cx - iw / 2 - 4) + ';top:' + px(cy - ih / 2 - 3) + ';width:16px;height:7px;background:rgba(255,255,240,.75);transform:rotate(-35deg)"></i><i class="mpv-ab" style="left:' + px(cx + iw / 2 - 12) + ';top:' + px(cy - ih / 2 - 3) + ';width:16px;height:7px;background:rgba(255,255,240,.75);transform:rotate(35deg)"></i>';
    return scene('mpv-wall', w, h, '<div class="mpv-floor" style="height:' + px(h - fy) + '"></div>' + item +
      '<div class="mpv-ab" style="left:' + px(manX) + ';top:' + px(fy - 165 * pc) + ';height:' + px(165 * pc) + '">' + MAN(165 * pc) + '</div>' +
      chips(proChips(sp, [paperWord(sp), boardWord(sp), '!เทียบคนสูง 165 ซม.']), true));
  }
  function A_roll(sp, w, h) {
    var d = dims(sp), sw = Math.min(w * (land(d) ? 0.62 : 0.4), h * 0.78 / (d[1] / d[0]) / 1.1), sh = sw * d[1] / d[0];
    return scene('mpv-desk', w, h, '<div class="mpv-tilt" style="transform:translate(-3%,-2%) rotateX(40deg) rotateZ(-6deg)">' +
      pdiv(sp, 0, 'position:absolute;width:' + px(sw) + ';height:' + px(sh) + ';left:' + px(-sw / 2) + ';top:' + px(-sh / 2), { cls: 'mpv-drop', hi: true }) +
      '<div class="mpv-ab" style="left:' + px(sw / 2 - 6) + ';top:' + px(-sh / 2 - 4) + ';width:22px;height:' + px(sh + 8) + ';border-radius:11px;background:linear-gradient(90deg,#d9d9d4,#fff 40%,#cfcfca 75%,#b9b9b3);box-shadow:4px 8px 12px rgba(0,0,0,.25)"></div></div>' +
      chips(proChips(sp, sp.copies > 1 ? ['!× ' + sp.copies + ' แผ่น'] : [])));
  }
  function A_vinyl(sp, w, h) {
    var d = dims(sp), view = Math.max(260, d[1] + 190), ws = wallScale(h, view, 0.12, Math.max(165, 90 + d[1])), fy = ws.fy, pc = Math.min(ws.pc, (w * 0.7) / d[0]);
    var vw = d[0] * pc, vh = d[1] * pc, x = (w - vw - 84 * pc) / 2, top = fy - (90 + d[1]) * pc;
    return scene('mpv-out', w, h, '<div class="mpv-ab" style="left:0;right:0;top:' + px(fy - (d[1] + 160) * pc) + ';height:' + px((d[1] + 160) * pc) + ';background:repeating-linear-gradient(90deg,#d3cdbf 0 ' + px(40 * pc) + ',#c9c2b2 ' + px(40 * pc) + ' ' + px(41 * pc) + ')"></div>' +
      '<div class="mpv-floor" style="height:' + px(h - fy) + ';background:linear-gradient(#9c9a93,#86847d)"></div>' +
      pdiv(sp, 0, 'position:absolute;left:' + px(x) + ';top:' + px(top) + ';width:' + px(vw) + ';height:' + px(vh) + ';box-shadow:4px 10px 16px -4px rgba(0,0,0,.35)', { hi: true }) +
      '<div class="mpv-ab" style="left:' + px(x + vw + 40 * pc) + ';top:' + px(fy - 165 * pc) + ';height:' + px(165 * pc) + '">' + MAN(165 * pc) + '</div>' +
      chips(['ไวนิล ' + (sp.sqm || 1) + ' ตร.ม.', '≈ ' + fmt(d[0] / 100) + '×' + fmt(d[1] / 100) + ' ม. (ตามสัดส่วนไฟล์)', '!เทียบคนสูง 165 ซม.'], true));
  }
  function A_cards(sp, w, h) {
    var nc = sp.k === 'namecard', d = dims(sp), cw = Math.min(w * (nc ? 0.34 : 0.4), h * 0.55 / (d[1] / d[0])), ch = cw * d[1] / d[0];
    var backIdx = sp.sides === 2 ? Math.min(1, sp.n - 1) : -1;
    var stack = '';
    if (nc) for (var i = 6; i >= 1; i--) stack += pdiv(sp, 0, 'position:absolute;width:' + px(cw) + ';height:' + px(ch) + ';left:' + px(-cw * 0.85) + ';top:' + px(-ch * 0.55 + i * 1.6) + ';filter:brightness(' + (1 - i * .03) + ')', { cls: 'mpv-sh' });
    var back = backIdx >= 0
      ? pdiv(sp, backIdx, 'position:absolute;width:' + px(cw) + ';height:' + px(ch) + ';left:' + px(nc ? cw * 0.12 : -cw * .6) + ';top:' + px(nc ? -ch * 0.05 : -ch * .9) + ';transform:rotate(' + (nc ? 16 : -14) + 'deg)', { cls: 'mpv-sh mpv-drop' })
      : '<div class="mpv-sh mpv-drop" style="width:' + px(cw) + ';height:' + px(ch) + ';left:' + px(nc ? cw * 0.12 : -cw * .6) + ';top:' + px(nc ? -ch * 0.05 : -ch * .9) + ';transform:rotate(' + (nc ? 16 : -14) + 'deg);background:#fbfbf8"></div>';
    var front = pdiv(sp, 0, 'position:absolute;width:' + px(cw) + ';height:' + px(ch) + ';left:' + px(nc ? -cw * 0.85 : -cw * .45) + ';top:' + px(nc ? -ch * 0.55 : -ch * .2) + (nc ? '' : ';transform:rotate(-3deg)'), { cls: 'mpv-sh mpv-drop', hi: true, inner: glossy(sp) ? '<i class="mpv-gloss"></i>' : '' });
    return scene('mpv-desk', w, h, '<div class="mpv-tilt" style="transform:rotateX(40deg) rotateZ(' + (nc ? -14 : -6) + 'deg)">' + (nc ? stack + back + front : back + front) + '</div>' +
      chips(proChips(sp, [sp.sides === 2 ? 'หน้า-หลัง' : 'หน้าเดียว', nc ? '!' + (sp.qty || 100) + ' ใบ' : sp.copies > 1 ? '!' + sp.copies + ' แผ่น = ' + sp.copies * 9 + ' ใบ' : '!1 แผ่น A3 = 9 ใบ'])));
  }
  function A_book(sp, w, h) {
    var pf = sp.k === 'portfolio', d = dims(sp), pw = Math.min(w * 0.29, h * 0.7 / (d[1] / d[0])), ph = pw * d[1] / d[0];
    var L = sp.n >= 3 ? 1 : 0, R = sp.n >= 3 ? 2 : Math.min(1, sp.n - 1);
    var gut = '<i class="mpv-ab" style="left:' + px(-pw * .12) + ';width:' + px(pw * .24) + ';top:0;height:' + px(ph) + ';background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.2) 50%,rgba(0,0,0,0))"></i>';
    var st = '';
    if (pf ? sp.staple : /เย็บ|มุงหลังคา/.test(sp.pbind || '')) { st = '<i class="mpv-ab" style="left:-1px;top:' + px(ph * .25) + ';width:3px;height:10px;background:#9a9a9a;border-radius:1px"></i><i class="mpv-ab" style="left:-1px;top:' + px(ph * .72) + ';width:3px;height:10px;background:#9a9a9a;border-radius:1px"></i>'; }
    var rings = '';
    if (/ห่วง/.test(sp.pbind || '')) { for (var i = 0; i < 11; i++) rings += '<i class="mpv-ring" style="width:' + px(pw * .12) + ';height:' + px(pw * .05) + ';left:' + px(-pw * .06) + ';top:' + px((i + .5) * ph / 11 - pw * .025) + '"></i>'; }
    var body = '<div class="mpv-sh" style="width:' + px(pw * 2 + 8) + ';height:' + px(ph + 6) + ';left:' + px(-pw - 4) + ';top:' + px(-ph / 2 - 1) + ';background:#f4f2ec;box-shadow:0 16px 26px -6px rgba(60,40,10,.35)"></div>' +
      pdiv(sp, L, 'position:absolute;width:' + px(pw) + ';height:' + px(ph) + ';left:' + px(-pw) + ';top:' + px(-ph / 2) + ';transform-origin:right center;transform:rotateY(8deg)', { cls: 'mpv-sh', hi: true }) +
      pdiv(sp, R, 'position:absolute;width:' + px(pw) + ';height:' + px(ph) + ';left:0;top:' + px(-ph / 2) + ';transform-origin:left center;transform:rotateY(-8deg)', { cls: 'mpv-sh', hi: true }) +
      '<div class="mpv-ab" style="left:0;top:' + px(-ph / 2) + ';height:' + px(ph) + '">' + gut + st + rings + '</div>';
    var shN = Math.ceil(bookPages(sp) / 4);
    return scene('mpv-desk', w, h, '<div class="mpv-tilt" style="transform:translate(0,-6%) rotateX(40deg) rotateZ(-4deg)">' + body + '</div>' +
      chips([sizeWord(sp), pf ? (sp.staple ? 'เย็บมุงหลังคา' : '') : (sp.pbind || ''), lamWord(sp), '!' + sp.n + ' หน้า' + (pf ? '' : ' = ' + shN + ' แผ่นพับ') + (sp.copies > 1 ? ' × ' + sp.copies + ' เล่ม' : '')]));
  }
  // สติ๊กเกอร์: วางชิ้นตามที่ระบบคำนวณได้จริง (stickerPerSheet) — กริดเรียงแบบเดียวกับตัวคำนวณราคา
  function stkLayout(sp) {
    var s = sp.stk || {}, t = s.t === 'pvc' ? 'pvc' : 'pp', S = t === 'pvc' ? [100, 100] : [33.02, 48.26], M = 0.5, G = 0.05;
    var uw = S[0] - M * 2, uh = S[1] - M * 2, w0 = +s.w || 0, h0 = +s.h || 0;
    var fit = function (a, b) { return (!(a > 0) || !(b > 0) || a > uw + 1e-9 || b > uh + 1e-9) ? [0, 0] : [Math.floor((uw + G) / (a + G) + 1e-9), Math.floor((uh + G) / (b + G) + 1e-9)]; };
    var p = fit(w0, h0), q = fit(h0, w0), rot = q[0] * q[1] > p[0] * p[1];
    var g = rot ? q : p, pw = rot ? h0 : w0, ph = rot ? w0 : h0;
    return { t: t, S: S, M: M, G: G, c: g[0], r: g[1], pw: pw, ph: ph, rot: rot, cap: g[0] * g[1], ok: w0 > 0 && h0 > 0 };
  }
  function stkSheet(sp, sw, sh, cut) {
    var L = stkLayout(sp), k = sw / L.S[0], out = '';
    if (!L.ok || !L.cap) return '<div class="mpv-msg" style="font-size:12px">' + (L.ok ? 'ชิ้นใหญ่เกินแผ่น' : 'กรอกขนาดชิ้นสติ๊กเกอร์ก่อน') + '</div>';
    var max = Math.min(L.cap, 400);
    for (var i = 0; i < max; i++) {
      var c = i % L.c, r = Math.floor(i / L.c), x = (L.M + c * (L.pw + L.G)) * k, y = (L.M + r * (L.ph + L.G)) * k;
      out += pdiv(sp, 0, 'position:absolute;left:' + px(x) + ';top:' + px(y) + ';width:' + px(L.pw * k) + ';height:' + px(L.ph * k) , { fit: 'contain', inner: cut ? '<i class="mpv-cut" style="inset:0;border-radius:2px"></i>' : '' });
    }
    return out;
  }
  function A_sticker(sp, w, h) {
    var L = stkLayout(sp), sw = Math.min(w * 0.36, h * 0.78 / (L.S[1] / L.S[0]) / 1.05), sh = sw * L.S[1] / L.S[0];
    var pk = L.ok && L.cap ? Math.min(w * 0.2, h * 0.3, Math.max(40, L.pw * sw / L.S[0] * 1.3)) : 0;
    return scene('mpv-desk', w, h, '<div class="mpv-tilt" style="transform:translate(-8%,-2%) rotateX(38deg) rotateZ(-10deg)"><div class="mpv-sh mpv-drop" style="width:' + px(sw) + ';height:' + px(sh) + ';left:' + px(-sw / 2) + ';top:' + px(-sh / 2) + ';background:#fff">' + stkSheet(sp, sw, sh, false) + '</div></div>' +
      (pk ? pdiv(sp, 0, 'position:absolute;left:' + px(w * .66) + ';top:' + px(h * .46) + ';width:' + px(pk) + ';height:' + px(pk * L.ph / L.pw) + ';transform:rotate(18deg);box-shadow:6px 12px 14px rgba(0,0,0,.28);border:3px solid #fff;border-radius:6px', { fit: 'cover' }) : '') +
      chips([L.t === 'pvc' ? 'PVC 1 ตร.ม.' : 'PP แผ่น 13×19 นิ้ว', L.ok ? 'ชิ้น ' + fmt(+sp.stk.w) + '×' + fmt(+sp.stk.h) + ' ซม.' : '', L.cap ? '!' + L.cap + ' ชิ้น/' + (L.t === 'pvc' ? 'ตร.ม.' : 'แผ่น') : '']));
  }
  function A_standee(sp, w, h) {
    var ws = wallScale(h, 175, 0.13, Math.max(165, sp.stand ? 160 : 120)), fy = ws.fy, pc = ws.pc, bw = 60 * pc, bh = 120 * pc, x = (w - 154 * pc) / 2 + bw / 2, base = 6 * pc, lift = sp.stand ? 40 * pc : 0;
    return scene('mpv-wall', w, h, '<div class="mpv-floor" style="height:' + px(h - fy) + '"></div>' +
      (sp.stand ? '<div class="mpv-ab" style="left:' + px(x - 1.5) + ';top:' + px(fy - lift - 4) + ';width:3px;height:' + px(lift + 4) + ';background:linear-gradient(90deg,#8a919c,#cfd3da,#8a919c)"></div><div class="mpv-ab" style="left:' + px(x - bw * .42) + ';top:' + px(fy - base) + ';width:' + px(bw * .84) + ';height:' + px(base) + ';border-radius:4px;background:linear-gradient(#cfd3da,#8a919c);box-shadow:0 4px 6px rgba(0,0,0,.3)"></div>' : '') +
      pdiv(sp, 0, 'position:absolute;left:' + px(x - bw / 2) + ';top:' + px(fy - lift - bh - (sp.stand ? 0 : 1)) + ';width:' + px(bw) + ';height:' + px(bh) + ';box-shadow:6px 10px 18px -4px rgba(0,0,0,.35)' + (sp.stand ? '' : ';transform-origin:bottom center;transform:rotate(-1.5deg)'), { hi: true }) +
      '<div class="mpv-ab" style="left:' + px(x + bw / 2 + 50 * pc) + ';top:' + px(fy - 165 * pc) + ';height:' + px(165 * pc) + '">' + MAN(165 * pc) + '</div>' +
      chips(['Standy 60×120 ซม.', sp.stand ? 'ใส่ขาตั้ง' : 'ไม่ใส่ขาตั้ง', '!เทียบคนสูง 165 ซม.'], true));
  }

  // ═══════════ แบบ B: เทียบขนาดจริง ═══════════
  function itemsFor(sp) {
    var d = dims(sp), A4 = { w: 21, h: 29.7, ref: 'กระดาษ<br>A4' }, ATM = { w: 8.56, h: 5.4, ref: 'บัตร<br>ATM' }, MANI = { w: 44, h: 165, man: true };
    switch (sp.k) {
      case 'doc': return [{ w: d[0], h: d[1], html: function (pc) { return docFace(sp, docSheets(sp)[0].f, d[0] * pc, true); }, main: 1 }, ATM];
      case 'poster': case 'plate': case 'blueprint': return [{ w: d[0], h: d[1], i: 0, main: 1, board: sp.k === 'plate' }, A4].concat(Math.max(d[0], d[1]) > 50 ? [MANI] : [ATM]);
      case 'vinyl': return [{ w: d[0], h: d[1], i: 0, main: 1 }, MANI];
      case 'postcard': case 'namecard': return [{ w: d[0], h: d[1], i: 0, main: 1 }].concat(sp.sides === 2 && sp.n > 1 ? [{ w: d[0], h: d[1], i: 1 }] : []).concat([ATM]);
      case 'sticker': return [{ w: d[0], h: d[1], i: 0, main: 1, fit: 'contain' }, ATM];
      case 'foldbook': case 'portfolio': return [{ w: d[0], h: d[1], i: 0, main: 1, note: 'กางออก = ' + (sp.k === 'portfolio' ? 'A3' : sp.size) }, A4];
      case 'standee': return [{ w: 60, h: 120, i: 0, main: 1 }, MANI, A4];
    }
    return [];
  }
  function B(sp, w, h) {
    var items = itemsFor(sp);
    if (!items.length) return '';
    var maxH = Math.max.apply(null, items.map(function (i) { return i.h; })), totW = items.reduce(function (a, i) { return a + i.w; }, 0);
    var gapCm = maxH * 0.12, span = totW + gapCm * (items.length - 1);
    var pc = Math.min((w - 70) / span, (h - 78) / maxH);
    var steps = [1, 5, 10, 50, 100, 500], step = steps.filter(function (s) { return s * pc >= 14; })[0] || 500;
    var base = h - 40, x = (w - span * pc) / 2 + 10, out = '';
    items.forEach(function (it) {
      var iw = it.w * pc, ih = it.h * pc, top = base - ih;
      if (it.man) out += '<div class="mpv-ab" style="left:' + px(x) + ';top:' + px(top) + ';height:' + px(ih) + '">' + MAN(ih) + '</div><div class="mpv-dim" style="left:' + px(Math.min(x - 6, w - 80)) + ';top:' + px(base + 6) + '">คนสูง 165 ซม.</div>';
      else if (it.ref) out += '<div class="mpv-ref" style="left:' + px(x) + ';top:' + px(top) + ';width:' + px(iw) + ';height:' + px(ih) + ';font-size:' + px(Math.min(10.5, iw / 4.2)) + '">' + (iw > 22 ? it.ref : '') + '</div>';
      else {
        var sty = 'position:absolute;left:' + px(x) + ';top:' + px(top) + ';width:' + px(iw) + ';height:' + px(ih) + ';box-shadow:' + (it.board ? '3px 3px 0 #eee,4px 4px 0 #cfcac0,0 10px 18px -6px rgba(0,0,0,.3)' : '0 10px 18px -6px rgba(0,0,0,.3),0 2px 4px rgba(0,0,0,.1)');
        out += it.html ? '<div style="' + sty + '">' + it.html(pc) + '</div>' : pdiv(sp, it.i, sty, { fit: it.fit || 'cover', hi: iw > 160 });
        if (it.main) {
          out += '<div class="mpv-dh" style="left:' + px(x) + ';top:' + px(base + 9) + ';width:' + px(iw) + '"></div><div class="mpv-dim" style="left:' + px(x + iw / 2) + ';top:' + px(base + 13) + ';transform:translateX(-50%)">' + fmt(it.w) + ' ซม.</div>';
          out += '<div class="mpv-dv" style="left:' + px(x - 9) + ';top:' + px(top) + ';height:' + px(ih) + '"></div><div class="mpv-dim" style="left:' + px(x - 13) + ';top:' + px(top + ih / 2) + ';transform:translate(-100%,-50%)">' + fmt(it.h) + '</div>';
          if (it.note) out += '<div class="mpv-dim" style="left:' + px(x + iw / 2) + ';top:' + px(top - 16) + ';transform:translateX(-50%);color:#004FD6">' + it.note + '</div>';
        }
      }
      x += iw + gapCm * pc;
    });
    var g = step * pc;
    return '<div class="mpv mpv-grid" style="width:' + px(w) + ';height:' + px(h) + ';background-image:linear-gradient(#e6ebf5 1px,transparent 1px),linear-gradient(90deg,#e6ebf5 1px,transparent 1px);background-size:' + px(g) + ' ' + px(g) + ';background-position:0 ' + px(base) + '">' +
      '<div class="mpv-ab" style="left:0;right:0;top:' + px(base) + ';border-top:1.5px solid #9aa6c2"></div>' + out + '<div class="mpv-scale">ช่องละ ' + step + ' ซม.</div></div>';
  }

  // ═══════════ แบบ C: ดูทีละแผ่น ═══════════
  function cropMarks(w, h) {
    var L = 8, o = 3, m = '';
    [[0, 0, -1, -1], [w, 0, 1, -1], [0, h, -1, 1], [w, h, 1, 1]].forEach(function (p) {
      m += '<i class="mpv-crop" style="left:' + px(p[2] < 0 ? p[0] - L - o : p[0] + o) + ';top:' + px(p[1]) + ';width:' + L + 'px;border-top-width:1px"></i>';
      m += '<i class="mpv-crop" style="left:' + px(p[0]) + ';top:' + px(p[3] < 0 ? p[1] - L - o : p[1] + o) + ';height:' + L + 'px;border-left-width:1px"></i>';
    });
    return m;
  }
  function proof(w, h, body, sum) { return '<div class="mpv mpv-proof" style="width:' + px(w) + ';height:' + px(h) + '"><div class="mpv-row">' + body + '</div><div class="mpv-sum">' + sum + '</div></div>'; }
  function C(sp, w, h) {
    var H = h - 54;
    switch (sp.k) {
      case 'doc': return C_doc(sp, w, h, H);
      case 'foldbook': case 'portfolio': return C_book(sp, w, h, H);
      case 'postcard': case 'namecard': return C_cards(sp, w, h, H);
      case 'sticker': {
        var L = stkLayout(sp), pc = Math.min((w - 60) / L.S[0], (H - 34) / L.S[1]), sw = L.S[0] * pc, sh = L.S[1] * pc;
        return proof(w, h, '<div><div class="mpv-ps" style="width:' + px(sw) + ';height:' + px(sh) + '">' + stkSheet(sp, sw, sh, true) + '</div><div class="mpv-pl">' + (L.t === 'pvc' ? 'พื้นที่ 1 ตร.ม. (100×100 ซม.)' : 'แผ่น 13×19 นิ้ว') + '</div></div>',
          L.cap ? 'วางได้ ' + L.cap + ' ชิ้น/' + (L.t === 'pvc' ? 'ตร.ม.' : 'แผ่น') + ' · ไดคัทตามเส้นชมพู <span>· ระบบจัดเรียงให้อัตโนมัติ</span>' : 'กรอกขนาดชิ้นสติ๊กเกอร์ (ซม.) ก่อน แล้วจะเห็นการวางชิ้นบนแผ่น');
      }
      default: { // poster / plate / blueprint / vinyl / standee
        var d = dims(sp), two = sp.sides === 2 && sp.n > 1 && sp.k === 'poster';
        var pc2 = Math.min((w - 90) / (d[0] * (two ? 2.15 : 1)), (H - 50) / d[1]), iw = d[0] * pc2, ih = d[1] * pc2, sm = Math.max(4, Math.min(iw, ih) * 0.04);
        var one = function (i, lbl) { return '<div>' + pdiv(sp, i, 'width:' + px(iw) + ';height:' + px(ih), { cls: 'mpv-ps', hi: true, inner: cropMarks(iw, ih) + '<i class="mpv-safe" style="inset:' + px(sm) + '"></i>' }) + '<div class="mpv-pl">' + lbl + '</div></div>'; };
        var lbl = (sp.k === 'vinyl' ? '≈ ' : (sp.k === 'poster' || sp.k === 'plate' || sp.k === 'blueprint') && sp.size ? sp.size + ' ' : '') + fmt(d[0]) + '×' + fmt(d[1]) + ' ซม.';
        return proof(w, h, two ? '<div class="mpv-pair">' + one(0, 'ด้านหน้า') + one(1, 'ด้านหลัง') + '</div>' : one(0, lbl),
          (sp.k === 'plate' ? 'พิมพ์แล้วติด' + (boardWord(sp) || 'บอร์ด') + ' · ' : sp.k === 'blueprint' ? 'พิมพ์ขาวดำ · ' : '') + 'ขอบดำ = ขนาดจริง · เส้นเขียว = เขตปลอดภัย <span>· ตัวหนังสือ/รูปที่ชิดขอบเกินไปอาจถูกตัด</span>');
      }
    }
  }
  function C_doc(sp, w, h, H) {
    var shs = docSheets(sp), show = shs.slice(0, 4), per = sp.sides === 2 ? 2 : 1, L = docLay(sp), fw = 30;
    for (var k = 1; k <= show.length; k++) { var rows = Math.ceil(show.length / k); fw = Math.max(fw, Math.min((w - 40) / (k * per) - 12 * per, ((H - 34 - (shs.length > 4 ? 18 : 0)) / rows - 30) / L.ratio)); }
    var band = sp.bind === 'tape' || sp.bind === 'glue';
    var mk = function (pages, lbl, back) {
      var d = '', fh = fw * L.ratio;
      if (sp.bind === 'corner' && !back) d = '<i class="mpv-staple" style="left:3px;top:5px;width:10px"></i>';
      if (sp.bind === 'coil') for (var j = 0; j < 9; j++) d += '<i class="mpv-hole" style="background:#9aa3b5;width:4px;height:4px;' + (back ? 'right' : 'left') + ':3px;top:' + px((j + .5) * fh / 9 - 2) + '"></i>';
      if (band) d += '<i class="mpv-band" style="' + (back ? 'right' : 'left') + ':0;width:' + px(fw * .06) + '"></i>';
      return '<div><div class="mpv-ps">' + docFace(sp, pages, fw, fw > 150) + d + '</div><div class="mpv-pl">' + lbl + '</div></div>';
    };
    var body = show.map(function (s, i) { return '<div class="mpv-pair">' + mk(s.f, 'แผ่น ' + (i + 1) + (sp.sides === 2 ? ' หน้า' : ''), false) + (s.b ? mk(s.b, 'แผ่น ' + (i + 1) + ' หลัง', true) : '') + '</div>'; }).join('') +
      (shs.length > 4 ? '<div class="mpv-pl" style="align-self:center;width:100%">+ อีก ' + (shs.length - 4) + ' แผ่น</div>' : '');
    var note = band ? ' <span>· แถบชมพู = ส่วนที่ถูกเข้าเล่ม</span>' : sp.bind === 'coil' ? ' <span>· จุด = รูเจาะสันห่วง</span>' : '';
    return proof(w, h, body, 'พิมพ์จริง ' + shs.length + ' แผ่น A4' + (sp.copies > 1 ? ' × ' + sp.copies + ' ชุด' : '') + ' · ' + (sp.color === 'bw' ? 'ขาวดำ (สีในไฟล์ออกเป็นสีเทา)' : colorWord(sp)) + ' · ' + (sp.sides === 2 ? 'หน้า-หลัง' : 'หน้าเดียว') + (sp.nup > 1 ? ' · ' + sp.nup + ' หน้า/แผ่น' : '') + (STD_BIND[sp.bind] ? ' · ' + STD_BIND[sp.bind] : '') + note);
  }
  // เรียงหน้าเล่มพับครึ่ง (ซ้อนแผ่นแล้วพับกลาง): แผ่นที่ s (เริ่ม 0) ด้านหน้า = [N-2s, 1+2s] · ด้านหลัง = [2+2s, N-1-2s]
  function C_book(sp, w, h, H) {
    var N = bookPages(sp), nS = N / 4, show = Math.min(nS, 2), sheet = sp.k === 'portfolio' ? 'A3' : sp.size;
    var fw = 30, more = nS > show ? 18 : 0;
    for (var k = 1; k <= show; k++) { var rows = Math.ceil(show / k); fw = Math.max(fw, Math.min((w - 40) / (2 * k) - 10, ((H - 34 - more) / rows - 26) / (21 / 29.7))); }
    var fh = fw * 21 / 29.7;
    var half = function (pair) { return '<div class="mpv-face mpv-multi" style="width:' + px(fw) + ';height:' + px(fh) + ';grid-template-columns:1fr 1fr;padding:2px;gap:2px">' + pair.map(function (p) { return pdiv(sp, p - 1, '', { cls: 'mpv-cell', fit: 'contain', blank: '#fafafa' }); }).join('') + '</div>'; };
    var sh = function (pair, lbl) { return '<div><div class="mpv-ps">' + half(pair) + '<i class="mpv-fold"></i><span class="mpv-pno" style="left:22%">' + pair[0] + '</span><span class="mpv-pno" style="left:72%">' + pair[1] + '</span></div><div class="mpv-pl">' + lbl + '</div></div>'; };
    var body = '';
    for (var s = 0; s < show; s++) body += '<div class="mpv-pair">' + sh([N - 2 * s, 1 + 2 * s], 'แผ่น ' + (s + 1) + ' หน้า') + sh([2 + 2 * s, N - 1 - 2 * s], 'แผ่น ' + (s + 1) + ' หลัง') + '</div>';
    if (nS > show) body += '<div class="mpv-pl" style="width:100%">+ อีก ' + (nS - show) + ' แผ่น</div>';
    var blank = N - sp.n;
    return proof(w, h, body, 'ระบบเรียงหน้าให้แล้ว: พิมพ์ ' + nS + ' แผ่น ' + sheet + ' หน้า-หลัง → พับครึ่งซ้อนกัน = เล่ม ' + (BOOK[sheet] || 'A4') + ' ' + N + ' หน้า' + (blank > 0 ? ' <span>· หน้าว่างท้ายเล่ม ' + blank + ' หน้า</span>' : '') + ' <span>· เส้นชมพู = รอยพับ</span>');
  }
  function C_cards(sp, w, h, H) {
    var nc = sp.k === 'namecard', d = dims(sp);
    // Postcard: 9 ใบ/แผ่น A3 (3×3) · นามบัตร: 25 ใบ/แผ่น (5×5 — 100 ใบ = 4 แผ่น ตามเรทร้าน)
    var cols = nc ? 5 : 3, rows = nc ? 5 : 3, SW = cols * d[0] + 2, SH = rows * d[1] + 2;
    var two = sp.sides === 2, pc = Math.min((w - 60) / (SW * (two ? 2.1 : 1)), (H - 30) / SH), sw = SW * pc, shh = SH * pc;
    var grid = function (i) { var o = ''; for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) o += pdiv(sp, i, 'position:absolute;left:' + px(pc + c * d[0] * pc) + ';top:' + px(pc + r * d[1] * pc) + ';width:' + px(d[0] * pc) + ';height:' + px(d[1] * pc) + ';outline:1px dashed rgba(224,33,138,.9);outline-offset:-0.5px', {}); return o; };
    var one = function (i, lbl) { return '<div><div class="mpv-ps" style="width:' + px(sw) + ';height:' + px(shh) + '">' + grid(i) + '</div><div class="mpv-pl">' + lbl + '</div></div>'; };
    var back = Math.min(1, sp.n - 1);
    var sheets = nc ? Math.ceil((sp.qty || 100) / 25) : Math.max(1, sp.copies || 1);
    return proof(w, h, two ? '<div class="mpv-pair">' + one(0, 'ด้านหน้า') + one(back, 'ด้านหลัง') + '</div>' : one(0, 'แผ่นพิมพ์ A3'),
      (nc ? (sp.qty || 100) + ' ใบ = ' + sheets + ' แผ่น (25 ใบ/แผ่น)' : sheets + ' แผ่น × 9 ใบ = ' + sheets * 9 + ' ใบ') + ' · ตัดตามเส้นชมพู' + (two ? ' <span>· ด้านหลังพิมพ์ตรงกับด้านหน้า</span>' : ''));
  }

  // แท็บเริ่มต้นตามประเภทงาน (เจ้าของเลือกตามที่แนะนำ 2026-12-18): เอกสาร/นามบัตร/Postcard → เสมือนจริง · งานใหญ่ → เทียบขนาด · หลายหน้า/แผ่น เล่มพับ สติ๊กเกอร์ → ทีละแผ่น
  function defTab(sp) {
    if (!sp) return 'A';
    if (sp.k === 'doc') return sp.nup > 1 ? 'C' : 'A';
    if (sp.k === 'foldbook' || sp.k === 'sticker') return 'C';
    if (sp.k === 'poster' || sp.k === 'plate' || sp.k === 'vinyl' || sp.k === 'standee' || sp.k === 'blueprint') return 'B';
    return 'A';
  }
  function render(tab, sp, w, h) {
    w = Math.max(200, Math.floor(w)); h = Math.max(160, Math.floor(h));
    if (!sp || !sp.k) return scene('mpv-grid', w, h, '<div class="mpv-msg">เลือกประเภทงานก่อน แล้วตัวอย่างจะขึ้นตรงนี้ครับ</div>');
    try { return (tab === 'B' ? B : tab === 'C' ? C : A)(sp, w, h); }
    catch (e) { try { console.error('preview:', e); } catch (e2) {} return scene('mpv-grid', w, h, '<div class="mpv-msg">แสดงตัวอย่างไม่ได้ชั่วคราว</div>'); }
  }
  window.MPV = { render: render, defTab: defTab, TABS: [['A', 'เสมือนจริง'], ['B', 'เทียบขนาด'], ['C', 'ทีละแผ่น']] };
})();
