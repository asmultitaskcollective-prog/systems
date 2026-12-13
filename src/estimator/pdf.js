// Minimal PDF writer: Helvetica text, lines, filled boxes and JPEG images, several pages. No libraries.
// Coordinates are in points from the TOP-left corner (y grows downwards), converted on output.

// Helvetica and Helvetica-Bold advance widths for characters 32..126 (per 1000 units).
const W_REG = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const W_BOLD = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
const WIN = { '€': 0x80, '‚': 0x82, 'ƒ': 0x83, '„': 0x84, '…': 0x85, '†': 0x86, '‡': 0x87, 'ˆ': 0x88, '‰': 0x89, 'Š': 0x8a, '‹': 0x8b, 'Œ': 0x8c, 'Ž': 0x8e,
  '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, '˜': 0x98, '™': 0x99, 'š': 0x9a, '›': 0x9b, 'œ': 0x9c, 'ž': 0x9e, 'Ÿ': 0x9f };

/** Encode text to single-byte WinAnsi; characters the standard fonts cannot show become '?'. */
export function encodeText(str) {
  let out = '';
  for (const ch of String(str ?? '')) {
    const c = ch.codePointAt(0);
    let b;
    if (WIN[ch] !== undefined) b = WIN[ch];
    else if (c >= 32 && c < 127) b = c;
    else if (c >= 0xa0 && c <= 0xff) b = c;
    else if (ch === '\n' || ch === '\t' || ch === '\r') b = 32;
    else b = 63;
    out += String.fromCharCode(b);
  }
  return out;
}

export function textWidth(str, size, bold = false) {
  const e = encodeText(str);
  let w = 0;
  for (let i = 0; i < e.length; i++) {
    const b = e.charCodeAt(i);
    w += b >= 32 && b <= 126 ? (bold ? W_BOLD : W_REG)[b - 32] : 556;
  }
  return (w * size) / 1000;
}

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
const f2 = (v) => (Math.round(v * 100) / 100).toString();

export class Pdf {
  constructor(paper = 'A4') {
    this.w = paper === 'Letter' ? 612 : 595.28;
    this.h = paper === 'Letter' ? 792 : 841.89;
    this.pages = [];
    this.images = [];
    this.addPage();
  }
  addPage() { this.ops = []; this.pages.push(this.ops); }
  rgb(hex) {
    const v = parseInt(hex.replace('#', ''), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((c) => f2(c / 255)).join(' ');
  }
  text(x, y, str, { size = 10, bold = false, color = '#0f172a', align = 'left' } = {}) {
    let tx = x;
    if (align !== 'left') { const w = textWidth(str, size, bold); tx = align === 'right' ? x - w : x - w / 2; }
    this.ops.push(`BT ${this.rgb(color)} rg /${bold ? 'F2' : 'F1'} ${size} Tf ${f2(tx)} ${f2(this.h - y)} Td (${esc(encodeText(str))}) Tj ET`);
  }
  rect(x, y, w, h, fill) { this.ops.push(`${this.rgb(fill)} rg ${f2(x)} ${f2(this.h - y - h)} ${f2(w)} ${f2(h)} re f`); }
  line(x1, y1, x2, y2, color = '#cbd5e1', width = 0.6) {
    this.ops.push(`${this.rgb(color)} RG ${width} w ${f2(x1)} ${f2(this.h - y1)} m ${f2(x2)} ${f2(this.h - y2)} l S`);
  }
  /** Shorten text with an ellipsis so it fits in maxW. */
  fit(str, maxW, size, bold = false) {
    let s = String(str ?? '');
    if (textWidth(s, size, bold) <= maxW) return s;
    while (s.length > 1 && textWidth(`${s}…`, size, bold) > maxW) s = s.slice(0, -1);
    return `${s.trimEnd()}…`;
  }
  /** Split text into lines no wider than maxW. */
  wrap(str, maxW, size, bold = false) {
    const out = [];
    for (const para of String(str ?? '').split(/\r?\n/)) {
      let cur = '';
      for (const word of para.split(/\s+/).filter(Boolean)) {
        const next = cur ? `${cur} ${word}` : word;
        if (textWidth(next, size, bold) <= maxW || !cur) cur = next;
        else { out.push(cur); cur = word; }
      }
      out.push(cur);
    }
    return out;
  }
  /** Register a JPEG (binary string of its bytes) and draw it. */
  image(jpeg, pxW, pxH, x, y, w, h) {
    const name = `Im${this.images.length + 1}`;
    this.images.push({ name, jpeg, pxW, pxH });
    this.ops.push(`q ${f2(w)} 0 0 ${f2(h)} ${f2(x)} ${f2(this.h - y - h)} cm /${name} Do Q`);
  }
  /** Build the file. Every character is one byte, so string length = byte offset. */
  output(title = 'Estimate') {
    const objs = [];
    const add = (s) => { objs.push(s); return objs.length; };
    add('<< /Type /Catalog /Pages 2 0 R >>');
    add(''); // pages, filled in below
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const imgRefs = this.images.map((im) => `/${im.name} ${add(`<< /Type /XObject /Subtype /Image /Width ${im.pxW} /Height ${im.pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.jpeg.length} >>\nstream\n${im.jpeg}\nendstream`)} 0 R`).join(' ');
    const info = add(`<< /Title (${esc(encodeText(title))}) /Producer (ASMC Trade Estimator) >>`);
    const kids = [];
    for (const ops of this.pages) {
      const content = ops.join('\n');
      const c = add(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
      const p = add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f2(this.w)} ${f2(this.h)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${imgRefs ? ` /XObject << ${imgRefs} >>` : ''} >> /Contents ${c} 0 R >>`);
      kids.push(`${p} 0 R`);
    }
    objs[1] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`;
    let out = '%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';
    const offsets = objs.map((o, i) => { const at = out.length; out += `${i + 1} 0 obj\n${o}\nendobj\n`; return at; });
    const xref = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
    out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    const bytes = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 0xff;
    return bytes;
  }
}
