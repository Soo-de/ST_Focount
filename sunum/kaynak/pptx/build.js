// Builds the ST.Focount intro deck as native PowerPoint so Canva imports every heading and paragraph as one text box.
// Layout is authored in the 1920x1080 px grid of the HTML version: 144 px = 1 in, 1 px = 0.5 pt.
const pptxgen = require("pptxgenjs");
const path = require("path");

const IMG = (f) => path.join(__dirname, "img", f);
const IN = (v) => v / 144;
const PT = (v) => v * 0.5;

const C = {
  night: "0B0F16", navy: "001849", paper: "F3F5F8", white: "FFFFFF",
  sigBlue: "009AF9", deepBlue: "0060C0", sigRed: "F5504A", deepRed: "C8202B",
};
const THEME = {
  night: { bg: C.night, fg: C.white, mu: "9AA6B8", ln: "2A3342", bl: C.sigBlue, rd: C.sigRed },
  navy: { bg: C.navy, fg: C.white, mu: "A9B8D6", ln: "1D3B75", bl: C.sigBlue, rd: C.sigRed },
  paper: { bg: C.paper, fg: C.night, mu: "566173", ln: "D5DBE4", bl: C.deepBlue, rd: C.deepRed },
};
const F = { display: "Saira Condensed", text: "Saira", accent: "Pattaya" };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in = 1920 x 1080 px
pres.title = "ST.Focount Tanışma Etkinliği";
pres.company = "ST.Focount";

// ---- primitives -------------------------------------------------------------
function text(s, content, o) {
  const size = o.size;
  const opts = {
    x: IN(o.x), y: IN(o.y), w: IN(o.w), h: IN(o.h),
    fontFace: o.font || F.text, fontSize: PT(size), color: o.color, bold: !!o.bold,
    align: o.align || "left", valign: o.valign || "top", margin: 0, isTextBox: true, fit: "none", wrap: true,
  };
  if (o.spacing) opts.charSpacing = PT(size) * o.spacing;
  if (o.lh) opts.lineSpacing = PT(size) * o.lh;
  if (o.fill) opts.fill = { color: o.fill };
  if (o.inset !== undefined) opts.margin = o.inset;
  s.addText(content, opts);
}
const label = (s, t, str, x, y, w, color) =>
  text(s, str, { x, y, w, h: 30, size: 20, bold: true, spacing: 0.14, color: color || t.bl });
const display = (s, t, content, x, y, w, lines = 1, size = 120) =>
  text(s, content, { x, y, w, h: Math.ceil(size * 0.92 * lines + size * 0.25), size, font: F.display, bold: true, color: t.fg, lh: lines > 1 ? 0.92 : undefined });
const title = (s, t, str, x, y, w, h = 52) =>
  text(s, str, { x, y, w, h, size: 44, font: F.display, bold: true, color: t.fg, lh: 1.0 });
const lead = (s, t, content, x, y, w, h, color) =>
  text(s, content, { x, y, w, h, size: 32, color: color || t.fg, lh: 1.3 });
const body = (s, t, content, x, y, w, h, color) =>
  text(s, content, { x, y, w, h, size: 26, color: color || t.fg, lh: 1.4 });
const accent = (s, t, str, x, y, w, size = 64, color) =>
  text(s, str, { x, y, w, h: Math.ceil(size * 1.3), size, font: F.accent, color: color || t.bl });

function line(s, t, x, y, w) {
  s.addShape(pres.shapes.LINE, { x: IN(x), y: IN(y), w: IN(w), h: 0, line: { color: t.ln, width: 1 } });
}
function footer(s, t, page, w = 1728) {
  line(s, t, 96, 952, w);
  label(s, t, "ST.FOCOUNT · KULÜP TANITIMI", 96, 988, 800, t.mu);
  text(s, page, { x: 96 + w - 200, y: 970, w: 200, h: 50, size: 44, font: F.display, bold: true, color: t.mu, align: "right" });
}
function orbit(s, t, cx, cy, rx, ry, dot) {
  s.addShape(pres.shapes.OVAL, { x: IN(cx - rx), y: IN(cy - ry), w: IN(rx * 2), h: IN(ry * 2), rotate: -12, fill: { type: "none" }, line: { color: t.ln, width: 1.5 } });
  s.addShape(pres.shapes.OVAL, { x: IN(dot[0] - 14), y: IN(dot[1] - 14), w: IN(28), h: IN(28), fill: { color: t.bl }, line: { type: "none" } });
}
function frame(s, t, x, y, w, h) {
  s.addShape(pres.shapes.RECTANGLE, { x: IN(x), y: IN(y), w: IN(w), h: IN(h), fill: { type: "none" }, line: { color: t.ln, width: 1 } });
}
const img = (s, file, x, y, w, h, alt, extra = {}) =>
  s.addImage({ path: IMG(file), x: IN(x), y: IN(y), w: IN(w), h: IN(h), altText: alt, ...extra });
const tag = (s, str, x, y, w) =>
  text(s, str, { x, y, w, h: 40, size: 20, bold: true, spacing: 0.14, color: C.white, fill: C.deepRed, valign: "middle", inset: 6 });
function slide(themeName) {
  const s = pres.addSlide();
  s.background = { color: THEME[themeName].bg };
  return [s, THEME[themeName]];
}

// ---- 1 · Kapak ---------------------------------------------------------------
{
  const [s, t] = slide("navy");
  label(s, t, "KULÜP TANITIMI · TANIŞMA ETKİNLİĞİ", 96, 96, 820);
  display(s, t, "SAVUNMA\nTEKNOLOJİLERİ\nFOCOUNT KULÜBÜ", 96, 329, 840, 3);
  accent(s, t, "Hoş geldin!", 96, 684, 820);
  label(s, t, "SAKARYA ÜNİVERSİTESİ", 96, 954, 820, t.mu);
  img(s, "logo-white.png", 964, 332, 860, 415.5, "ST.Focount logosu");
}

// ---- 2 · İsim ----------------------------------------------------------------
{
  const [s, t] = slide("navy");
  orbit(s, t, 1380, 250, 760, 180, [637, 408]);
  label(s, t, "İSMİMİZ NEREDEN GELİYOR", 96, 474, 1200);
  const b = { color: t.bl }, w = { color: t.fg };
  display(s, t, [
    { text: "FO", options: b }, { text: "RT ", options: w }, { text: "CO", options: b }, { text: "MME ", options: w },
    { text: "UN", options: b }, { text: " ", options: w }, { text: "T", options: b }, { text: "URC", options: w },
  ], 96, 510, 1500);
  label(s, t, "FO + CO + UN + T = FOCOUNT", 96, 640, 1200, t.mu);
  accent(s, t, "Türk kadar güçlü", 96, 708, 1000);
  lead(s, t, "Gücümüzü ismimizden, cesaretimizi köklerimizden alıyoruz. Sadece teknoloji değil, sarsılmaz bir miras üretiyoruz.", 96, 822, 1000, 100);
  footer(s, t, "02");
}

// ---- 3 · CanSat ---------------------------------------------------------------
{
  const [s, t] = slide("night");
  label(s, t, "GEÇMİŞİN TECRÜBESİ", 96, 96, 920);
  display(s, t, "CANSAT 2022", 96, 132, 920);
  accent(s, t, "geleceğin teknolojisiyle buluşuyor", 96, 258, 940);
  text(s, "28", { x: 96, y: 372, w: 300, h: 230, size: 240, font: F.display, bold: true, color: t.rd });
  label(s, t, "İLK 28 TAKIM ARASINDA", 360, 540, 560, t.mu);
  lead(s, t, "ST.Focount takımı olarak CanSat Competition 2022'de ilk 28 takım arasına girerek Amerika'da gerçekleşecek yarışmaya katılmaya hak kazandık.", 96, 629, 920, 150);
  img(s, "s3-roket-beyaz.jpg", 1144, 96, 328, 888, "Beyaz roket fırlatma alanında");
  img(s, "s3-roket-kirmizi.jpg", 1496, 96, 328, 888, "Kırmızı roket atölyede");
  footer(s, t, "03", 920);
}

// ---- 4 · Takımlar --------------------------------------------------------------
{
  const [s, t] = slide("night");
  label(s, t, "TEKNOFEST", 96, 96, 800);
  display(s, t, "TAKIMLARIMIZ", 96, 132, 1200);
  const teams = [
    ["takim-kutayan.jpg", "İHA", "KUTAYAN İHA", "Kutayan İHA logosu"],
    ["takim-zenith.jpg", "Robolig", "ZENITH", "Zenith logosu"],
    ["takim-miras.jpg", "Sanayide Dijital Teknolojiler", "MİRAS", "Miras logosu"],
    ["takim-tyz.jpg", "Sağlıkta Yapay Zekâ", "TYZ", "TYZ logosu"],
  ];
  teams.forEach(([file, cat, name, alt], i) => {
    const x = 96 + i * 440;
    img(s, file, x, 310, 240, 240, alt, { rounding: true });
    s.addShape(pres.shapes.OVAL, { x: IN(x - 1), y: IN(309), w: IN(242), h: IN(242), fill: { type: "none" }, line: { color: t.ln, width: 1 } });
    title(s, t, cat, x, 582, 408, 100);
    label(s, t, name, x, 690, 408);
  });
  body(s, t, "Her takım kendi adı ve logosuyla, kulübümüzün çatısı altında yarışıyor.", 96, 866, 1200, 44, t.mu);
  footer(s, t, "04");
}

// ---- 5 · Projeler --------------------------------------------------------------
{
  const [s, t] = slide("night");
  label(s, t, "TAKIMLARIMIZIN İŞLERİ", 96, 96, 800);
  display(s, t, "PROJELERİMİZ", 96, 132, 1200);
  [["s5-miras.jpg", "MİRAS ROBOTU", "Miras robotu yarışma alanında"],
   ["s5-drone.jpg", "İHA", "İHA çimenlik alanda"],
   ["s5-platform.jpg", "ROBOTİK PLATFORM", "Tekerlekli robotik platform"]].forEach(([file, cap, alt], i) => {
    const x = 96 + i * 584;
    img(s, file, x, 302, 560, 500, alt);
    label(s, t, cap, x, 818, 560, t.mu);
  });
  footer(s, t, "05");
}

// ---- 6 · NeuroViva -------------------------------------------------------------
{
  const [s, t] = slide("night");
  label(s, t, "SAĞLIKTA YAPAY ZEKÂ · TYZ", 96, 96, 720);
  display(s, t, "NEUROVIVA", 96, 132, 720);
  lead(s, t, "Beyin BT ve MR görüntülerinde yapay zekâ destekli inme analizi.", 96, 286, 720, 100);
  img(s, "nv-masaustu-2.jpg", 96, 409, 720, 485.5, "NeuroViva masaüstü ana ekranı");
  frame(s, t, 96, 409, 720, 485.5);
  const ph = 400 * 1849 / 922;
  img(s, "nv-mobil-1.jpg", 1000, 139, 400, ph, "NeuroViva mobil BT analizi ekranı");
  img(s, "nv-mobil-2.jpg", 1424, 139, 400, ph, "NeuroViva mobil analiz listesi");
  frame(s, t, 1000, 139, 400, ph);
  frame(s, t, 1424, 139, 400, ph);
  footer(s, t, "06", 720);
}

// ---- 7 · Başarılar -------------------------------------------------------------
{
  const [s, t] = slide("navy");
  img(s, "s7-sdt.jpg", 960, 0, 960, 540, "Miras takımı Teknofest ödül töreninde");
  img(s, "s7-tyz.jpg", 960, 540, 960, 540, "Sağlıkta Yapay Zekâ final sonuç tablosu önünde TYZ takımı");
  label(s, t, "TEKNOFEST", 96, 96, 720);
  display(s, t, "BAŞARILARIMIZ", 96, 132, 820);
  const rows = [
    ["SANAYİDE DİJİTAL TEKNOLOJİLER", "TÜRKİYE 4.LÜĞÜ", "EN ÖZGÜN TASARIM ÖDÜLÜ"],
    ["SAĞLIKTA YAPAY ZEKÂ", "TÜRKİYE 4.LÜĞÜ"],
    ["ROBOLİG", "FİNALİST"],
  ];
  let y = 294;
  rows.forEach(([cat, res, award]) => {
    line(s, t, 96, y, 720);
    label(s, t, cat, 96, y + 24, 720, t.mu);
    text(s, res, { x: 96, y: y + 56, w: 720, h: 80, size: 72, font: F.display, bold: true, color: t.fg });
    let h = 24 + 34 + 68 + 24;
    if (award) { tag(s, award, 96, y + 136, 370); h += 40 + 10; }
    y += h;
  });
  line(s, t, 96, y, 720);
  footer(s, t, "07", 720);
}

// ---- 8 · Yarışma dalları -----------------------------------------------------
{
  const [s, t] = slide("paper");
  label(s, t, "YARIŞMALAR", 96, 96, 800);
  display(s, t, "YARIŞMA DALLARIMIZ", 96, 132, 1500);
  lead(s, t, "ST.Focount olarak Teknofest ve TÜBİTAK yarışmalarında farklı kategorilerde aktif olarak yer alıyoruz.", 96, 278, 1100, 100);
  [["logo-tubitak.png", "TÜBİTAK", "TÜBİTAK logosu"], ["logo-teknofest.png", "TEKNOFEST", "Teknofest logosu"]].forEach(([file, name, alt], i) => {
    const x = 96 + i * 880;
    s.addShape(pres.shapes.RECTANGLE, { x: IN(x), y: IN(417), w: IN(848), h: IN(296), fill: { color: C.white }, line: { color: t.ln, width: 1 } });
    img(s, file, x + 48, 465, 200, 200, alt);
    text(s, name, { x: x + 296, y: 510, w: 520, h: 110, size: 96, font: F.display, bold: true, color: t.fg, valign: "middle" });
  });
  footer(s, t, "08");
}

// ---- 9 · Vizyon ve misyon -------------------------------------------------------
{
  const [s, t] = slide("night");
  label(s, t, "VİZYON VE MİSYON", 96, 96, 760);
  display(s, t, "VİZYON VE\nMİSYONLARIMIZ", 96, 132, 760, 2, 104);
  lead(s, t, "ST.Focount olarak teknolojiyle geleceğimizi şekillendiriyoruz.", 96, 351, 760, 100, t.mu);
  const b = { color: t.bl }, w = { color: t.fg };
  const points = [
    [{ text: "Savunma teknolojileri odaklı etkinlikler, ", options: w }, { text: "workshoplar", options: b }, { text: " ve ", options: w }, { text: "eğitim programları", options: b }, { text: " düzenliyoruz. Üyelerimize sektördeki güncel gelişmeleri takip etme fırsatı sunuyoruz.", options: w }],
    [{ text: "Teknofest", options: b }, { text: " ve ", options: w }, { text: "TÜBİTAK", options: b }, { text: " gibi yarışmalara hazırlık süreçlerinde proje geliştirme ve takım çalışması deneyimi kazandırıyoruz.", options: w }],
    [{ text: "Farklı disiplinlerde uzmanlaşmış takımlarımızla ", options: w }, { text: "ulusal ve uluslararası", options: b }, { text: " projelerde yer alıyoruz.", options: w }],
  ];
  points.forEach((runs, i) => {
    const y = 343 + i * 189;
    line(s, t, 952, y, 872);
    lead(s, t, runs, 952, y + 32, 872, 135);
  });
  line(s, t, 952, 910, 872);
  footer(s, t, "09");
}

// ---- 10 · Etkinlikler ----------------------------------------------------------
{
  const [s, t] = slide("night");
  label(s, t, "KATIL, ÖĞREN, TANIŞ", 96, 96, 800);
  display(s, t, "ETKİNLİKLERİMİZ", 96, 132, 1500);
  const events = [
    ["Workshoplar", "Teknoloji alanında uygulamalı atölye çalışmalarıyla teknik becerilerinizi geliştirin, sosyal atölyelerde güzel zaman geçirin."],
    ["Seminerler", "Sektör uzmanları ve akademisyenlerle güncel savunma teknolojileri konularında bilgi alışverişi yapın."],
    ["Proje Geliştirme", "Teknofest ve TÜBİTAK yarışmalarına hazırlık için takım projeleri geliştirin."],
    ["Networking", "Farklı dallardaki takımlarla tanışın, deneyim paylaşın ve iş birliği fırsatları yakalayın."],
    ["Teknik Geziler", "Sektörün öncü firmalarını ve teknoloji merkezlerini yerinde ziyaret edin; teorik bilginin büyük projelere nasıl dönüştüğünü sahadaki profesyonellerden dinleyin."],
  ];
  events.forEach(([name, desc], i) => {
    const y = 294 + i * 120;
    line(s, t, 96, y, 1728);
    title(s, t, name, 96, y + 24, 420);
    body(s, t, desc, 564, y + 26, 1260, 84);
  });
  line(s, t, 96, 894, 1728);
  footer(s, t, "10");
}

// ---- 11 · Teşekkürler ----------------------------------------------------------
{
  const [s, t] = slide("navy");
  orbit(s, t, 1560, 220, 560, 160, [1012, 336]);
  img(s, "logo-white.png", 96, 96, 400, 193.2, "ST.Focount logosu");
  text(s, "Teşekkürler!", { x: 96, y: 500, w: 1200, h: 210, size: 160, font: F.accent, color: t.fg });
  title(s, t, "Dinlediğiniz için", 96, 700, 900);
  text(s, "@st_focount · SAKARYA ÜNİVERSİTESİ", { x: 96, y: 954, w: 900, h: 30, size: 20, bold: true, spacing: 0.14, color: t.mu });
}

pres.writeFile({ fileName: path.join(__dirname, "ST.Focount Tanışma Etkinliği.pptx") }).then((f) => console.log("wrote", f));
