/* MORE PRINT · บันทึกใบเสร็จเป็นไฟล์ PDF โดยตรง (เจ้าของสั่ง 2026-12-19) — ใช้ร่วมกันใน admin.html + pro.html (ReceiptTool)
 * เดิมกดแล้วเด้งหน้าต่างพิมพ์ของเบราว์เซอร์ + พิมพ์ออกมาล้นกระดาษ → ตอนนี้: วาดใบเสร็จเป็นภาพความละเอียดสูง แล้วใส่ใน PDF ขนาด A4 หน้าเดียว
 *   - วาดจากสำเนาของ #mpRcSheet ที่ความกว้างคงที่ RC_W px (มือถือกับคอมได้ไฟล์หน้าตาเหมือนกัน ไม่ขึ้นกับความกว้างจอ)
 *   - ย่อให้พอดีกรอบ A4 เว้นขอบ 12 มม. ทุกด้าน (ยาวเกินหน้า = ย่อลงจนพอดี) → พิมพ์ออกมาไม่ล้นแน่นอน
 *   - ชื่อไฟล์ = เลขที่ใบเสร็จ เช่น MP007.pdf
 *   - html2canvas โหลดตอนกดครั้งแรกเท่านั้น (cdnjs + integrity ล็อกไฟล์) · ไฟล์ PDF เขียนเองในนี้ ไม่ต้องใช้ไลบรารีอื่น
 * ES5 ล้วน (ไฟล์นี้ไม่ผ่าน Babel)
 */
(function () {
  var H2C_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  var H2C_SRI = 'sha512-BNaRQnYJYiPSqHHDb58B0yaPfCu+Wgds8Gp/gU33kqBtgNS4tSPHuGibyoeqMV/TJlSKda6FXzoEyYGjTe+vXA==';
  var RC_W = 720;              // ความกว้างใบเสร็จตอนวาด (px) = ความกว้างที่เห็นบนคอม
  var SCALE = 3;               // ความคมชัด (720×3 = 2160 px บนกระดาษกว้าง 186 มม. ≈ 295 dpi)
  var MAX_PX = 12000000;       // กันมือถือรุ่นเก่า canvas ใหญ่เกิน
  var PW = 595.28, PH = 841.89, MARGIN = 34.02; // A4 หน่วย pt · ขอบ 12 มม.
  var loading = null;

  function loadH2C() {
    if (window.html2canvas) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = H2C_SRC; s.integrity = H2C_SRI; s.crossOrigin = 'anonymous'; s.referrerPolicy = 'no-referrer';
      s.onload = function () { window.html2canvas ? res() : rej(new Error('html2canvas')); };
      s.onerror = function () { loading = null; s.remove(); rej(new Error('โหลดตัวสร้าง PDF ไม่สำเร็จ (เช็คอินเทอร์เน็ต)')); };
      document.head.appendChild(s);
    });
    return loading;
  }

  function waitImages(root) {
    var imgs = [].slice.call(root.querySelectorAll('img'));
    return Promise.all(imgs.map(function (im) {
      if (im.complete) return null;
      return new Promise(function (r) { im.onload = im.onerror = function () { r(); }; setTimeout(r, 4000); });
    }));
  }

  // วาดใบเสร็จ → canvas (สำเนาวางนอกจอ ความกว้างคงที่)
  function render(sheet) {
    var host = document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:absolute;left:-30000px;top:0;width:' + RC_W + 'px;background:#fff;pointer-events:none';
    var c = sheet.cloneNode(true);
    c.removeAttribute('id');
    c.style.width = RC_W + 'px'; c.style.maxWidth = 'none'; c.style.margin = '0';
    c.style.boxShadow = 'none'; c.style.borderRadius = '0';
    host.appendChild(c);
    document.body.appendChild(host);
    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready.catch(function () {}) : Promise.resolve();
    return Promise.all([waitImages(c), fontsReady]).then(function () {
      var h = c.offsetHeight || 1000;
      var sc = Math.min(SCALE, Math.sqrt(MAX_PX / (RC_W * h)));
      return window.html2canvas(c, { scale: sc, backgroundColor: '#ffffff', logging: false, useCORS: true,
        width: RC_W, height: h, windowWidth: RC_W + 80, scrollX: 0, scrollY: 0 });
    }).then(function (cv) { host.remove(); return cv; }, function (e) { host.remove(); throw e; });
  }

  function b64bytes(b64) {
    var bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function ascii(s) {
    var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 255;
    return out;
  }

  // PDF 1 หน้า A4 มีภาพ JPEG เดียว (จัดกลางแนวนอน ชิดขอบบน)
  function pdfFromCanvas(cv, title) {
    var jpg = b64bytes(cv.toDataURL('image/jpeg', 0.92).split(',')[1]);
    var iw = cv.width, ih = cv.height;
    var s = Math.min((PW - 2 * MARGIN) / iw, (PH - 2 * MARGIN) / ih);
    var w = iw * s, h = ih * s, x = (PW - w) / 2, y = PH - MARGIN - h;
    var parts = [], off = 0, xref = [];
    var add = function (b) { if (typeof b === 'string') b = ascii(b); parts.push(b); off += b.length; };
    var obj = function (n, write) { xref[n] = off; add(n + ' 0 obj\n'); write(); add('\nendobj\n'); };
    var safeTitle = String(title || 'receipt').replace(/[^\x20-\x7E]/g, '').replace(/[()\\]/g, '');
    var cs = 'q ' + w.toFixed(2) + ' 0 0 ' + h.toFixed(2) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' cm /Im0 Do Q';
    add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    obj(1, function () { add('<< /Type /Catalog /Pages 2 0 R >>'); });
    obj(2, function () { add('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'); });
    obj(3, function () { add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>'); });
    obj(4, function () {
      add('<< /Type /XObject /Subtype /Image /Width ' + iw + ' /Height ' + ih + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n');
      add(jpg); add('\nendstream');
    });
    obj(5, function () { add('<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream'); });
    obj(6, function () { add('<< /Title (' + safeTitle + ') /Producer (MORE PRINT) >>'); });
    var xo = off, tbl = 'xref\n0 7\n0000000000 65535 f \n';
    for (var n = 1; n <= 6; n++) tbl += ('0000000000' + xref[n]).slice(-10) + ' 00000 n \n';
    add(tbl + 'trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n' + xo + '\n%%EOF\n');
    return new Blob(parts, { type: 'application/pdf' });
  }

  // ชื่อไฟล์จากเลขที่ (ตัดอักขระที่ใช้ในชื่อไฟล์ไม่ได้)
  function fileName(no) {
    var n = String(no || '').trim().replace(/[\\\/:*?"<>|]+/g, '-').replace(/\s+/g, '_');
    return (n || 'ใบเสร็จ') + '.pdf';
  }

  function make(sheet, title) {
    if (!sheet) return Promise.reject(new Error('ไม่พบใบเสร็จ'));
    return loadH2C().then(function () { return render(sheet); }).then(function (cv) { return pdfFromCanvas(cv, title); });
  }

  function download(blob, name) {
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener'; a.style.display = 'none';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 120000); // iPhone ต้องรอให้กล่องดาวน์โหลดอ่านไฟล์ก่อน
  }

  // มือถือ: แชร์ไฟล์ (บันทึกลงแอปไฟล์ / ส่ง LINE) — ต้องเรียกจากการกดปุ่มโดยตรง
  function shareFile(blob, name) {
    try { return typeof File === 'function' && navigator.canShare && navigator.canShare({ files: [new File([blob], name, { type: 'application/pdf' })] }); } catch (e) { return false; }
  }
  function share(blob, name) {
    return navigator.share({ files: [new File([blob], name, { type: 'application/pdf' })], title: name });
  }

  window.MPRC = { make: make, download: download, fileName: fileName, canShare: shareFile, share: share,
    inApp: /\bLine\/|FBAN|FBAV|Instagram/i.test(navigator.userAgent || '') };
})();
