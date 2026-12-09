// Reformbar Tip-on-Card A6 (105 x 148 mm, 3 mm Beschnitt), beidseitig
const fs=require('fs');const path=require('path');const {chromium}=require('playwright');
const G=__dirname, OUT=path.join(G,'..'), B=path.join(G,'..','..');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(G,f)).toString('base64');
const F=(n,fam,w)=>`@font-face{font-family:${fam};font-weight:${w};src:url(${b64('fnt/'+n,'font/ttf')}) format("truetype")}`;
const FONTS=F('m600.ttf','Montserrat',600)+F('m700.ttf','Montserrat',700)+F('m800.ttf','Montserrat',800)+F('i400.ttf','Inter',400)+F('i500.ttf','Inter',500)+F('i600.ttf','Inter',600);
const logo=fs.readFileSync(path.join(B,'01_Hauptlogo/SVG_Vektor/reformbar_hauptlogo_blau.svg'),'utf8').replace(/<\?xml[^>]*>/,'').replace(/<title>.*?<\/title>/,'').replace(/<svg [^>]*>/,'').replace('</svg>','');
// QR
const QD='/opt/node22/lib/node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode';const QR=require(QD),EC=require(QD+'/QRErrorCorrectLevel');
const q=new QR(-1,EC.M);q.addData('https://reformbar.at/buchen/?utm_source=kleinezeitung&utm_medium=tipon');q.make();const n=q.getModuleCount();let r='';
for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))r+=`<rect x="${x}" y="${y}" width="1.03" height="1.03"/>`;
const qr=`<svg viewBox="-1 -1 ${n+2} ${n+2}" style="width:100%;display:block"><g fill="#1A2DB8">${r}</g></svg>`;
// Claim-Logo (gleiche Geometrie wie A5, als Block skaliert)
const s1=58/8368,X0=8,CAP1=9,cap1=1000*s1,rt1=CAP1+cap1+.32*cap1;
const claim=w=>`<svg viewBox="6 6 62 26" style="width:${w}mm;display:block;overflow:visible"><image href="${b64('alles_ist_kontur.png','image/png')}" x="6" y="6" width="64" height="12"/><g transform="translate(${X0-523*s1} ${rt1-733.5*s1}) scale(${s1})">${logo}</g></svg>`;
const plain=w=>`<svg viewBox="523 523 8368 1609" style="width:${w}mm;display:block">${logo}</svg>`;
const BL='#1A2DB8',CR='#FAF7F1',TX='#3d3a35';
const CH='#F8E1C5';
const pin=c=>`<svg viewBox="0 0 24 24" style="width:2.8mm;height:2.8mm;flex:none"><path d="M12 22s-7-6.1-7-12a7 7 0 0 1 14 0c0 5.9-7 12-7 12z" fill="${c}"/><circle cx="12" cy="10" r="2.6" fill="${BL}"/></svg>`;
const css=`${FONTS}
@page{size:111mm 154mm;margin:0}*{margin:0;padding:0;box-sizing:border-box}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:111mm;height:154mm;position:relative;overflow:hidden;background:${CR};color:${BL};font-family:Inter,sans-serif;page-break-after:always}
.abs{position:absolute}.tr{text-box:trim-both cap alphabetic}
.ey{font-family:Montserrat;font-weight:700;font-size:5.6pt;letter-spacing:.26em}
.h1{font-family:Montserrat;font-weight:800;letter-spacing:-.04em;line-height:1}
.qrp{position:absolute;right:9mm;top:9mm;width:23mm;display:flex;flex-direction:column;align-items:center;background:rgba(250,247,241,.94);border-radius:2.4mm;padding:1.4mm 1mm 2.2mm}
.qrp .q{width:20mm}
.qrp .l{font-family:Montserrat;font-weight:800;font-size:4pt;letter-spacing:.06em;margin-top:1.8mm;text-align:center;line-height:1.4;white-space:nowrap}
/* Vorderseite */
.fimg{position:absolute;left:0;top:0;width:111mm;height:auto}
.stack{position:absolute;left:10mm;right:10mm;display:flex;flex-direction:column}
.pill{display:flex;align-items:center;justify-content:center;gap:4.6mm;border:.45mm solid ${BL};border-radius:5mm;height:8.4mm;font-family:Montserrat;font-weight:800;font-size:8.4pt;white-space:nowrap}
.pill i,.dots i{width:.9mm;height:.9mm;border-radius:50%;background:#8C95DD;display:inline-block}
.adr{display:flex;align-items:center;justify-content:center;gap:1.4mm;font-family:Montserrat;font-weight:600;font-size:7pt}
.offer{border-top:.25mm solid #CCCEE8;padding-top:4.2mm;display:flex;flex-direction:column;gap:4mm}
.feat{border-left:.7mm solid ${BL};padding-left:3.6mm}
.fe{font-family:Montserrat;font-weight:700;font-size:4.6pt;letter-spacing:.24em;color:#4B59C4}
.ft{font-family:Montserrat;font-weight:800;font-size:13.5pt;letter-spacing:-.02em;margin-top:2.4mm}
.fd{font-size:6.6pt;line-height:1.4;color:${TX};margin-top:2.4mm}
.more{display:flex;align-items:center;justify-content:space-between;font-family:Montserrat;font-weight:700;font-size:5.6pt;white-space:nowrap}
.more .mh{font-size:4.4pt;letter-spacing:.2em;color:#4B59C4}
.more i{width:.8mm;height:.8mm;border-radius:50%;background:#8C95DD;display:inline-block}
.dots{display:flex;justify-content:space-between;align-items:center;font-family:Montserrat;font-weight:700;font-size:5.6pt;white-space:nowrap;border-top:.25mm solid #CCCEE8;padding-top:3.4mm}
/* Rückseite */
.vc{position:relative;background:#fff;border-radius:3mm;border:.35mm solid rgba(26,45,184,.25);display:flex;align-items:stretch;padding:5mm 0}
.vc:before,.vc:after{content:"";position:absolute;left:38mm;width:5mm;height:5mm;margin-left:-2.5mm;border-radius:50%;background:${CR};border:.35mm solid rgba(26,45,184,.25)}
.vc:before{top:-2.8mm;clip-path:inset(50% 0 0 0)}.vc:after{bottom:-2.8mm;clip-path:inset(0 0 50% 0)}
.vl{width:38mm;padding:0 3mm 0 5mm;border-right:.35mm dashed rgba(26,45,184,.35);display:flex;flex-direction:column;justify-content:center}
.vr{flex:1;padding:0 4.6mm;display:flex;flex-direction:column;justify-content:center;gap:2.6mm}
.vbig{font-family:Montserrat;font-weight:800;font-size:27pt;letter-spacing:-.04em;line-height:1}
.vsub{font-family:Montserrat;font-weight:800;font-size:7.4pt;line-height:1.25}
.vt{font-size:6pt;line-height:1.45;color:${TX}}
.vs{font-family:Montserrat;font-weight:800;font-size:6.6pt;line-height:1.3}
.gw{display:flex;justify-content:space-between;align-items:center;gap:4mm;border-top:.25mm solid #CCCEE8;padding-top:3.4mm}
.gw .t{font-family:Montserrat;font-weight:800;font-size:7.4pt;line-height:1.3}
.gw .u{font-size:6pt;color:${TX};margin-top:1.6mm}

.k{font-family:Montserrat;font-weight:800;font-size:13pt;line-height:1.18;letter-spacing:-.02em}
.s{font-size:7pt;line-height:4mm;color:${TX}}
.ph{font-family:Montserrat;font-weight:800;font-size:12pt;letter-spacing:-.01em}
.gz{position:relative;height:36mm}
.gz img{position:absolute;right:0;top:0;width:50mm;height:36mm;object-fit:cover;object-position:40% 60%;border-radius:4mm}
.ticket{position:absolute;left:0;top:5mm;width:52mm;background:#fff;border-radius:2.6mm;transform:rotate(-4deg);border:.35mm solid rgba(26,45,184,.25);padding:4.6mm 4.4mm 4.2mm;z-index:2}
.ticket:before,.ticket:after{content:"";position:absolute;top:50%;width:4mm;height:4mm;margin-top:-2mm;border-radius:50%;background:${CR};border:.35mm solid rgba(26,45,184,.25)}
.ticket:before{left:-2.2mm;clip-path:inset(0 0 0 50%)}.ticket:after{right:-2.2mm;clip-path:inset(0 50% 0 0)}
.ticket .e{font-family:Montserrat;font-weight:700;font-size:4.8pt;letter-spacing:.18em}
.ticket .tk{font-family:Montserrat;font-weight:800;font-size:10.6pt;letter-spacing:-.02em;line-height:1.12;margin-top:2.4mm}
.ticket .ts{font-size:5.8pt;line-height:3.2mm;color:#4B59C4;margin-top:2.2mm}
.badge{position:absolute;right:-2mm;top:-4mm;width:12.5mm;height:12.5mm;border-radius:50%;background:${BL};color:#fff;font-family:Montserrat;font-weight:800;font-size:8pt;display:flex;align-items:center;justify-content:center;transform:rotate(10deg);z-index:3;border:.6mm solid ${CR}}
.fgrid{display:flex;justify-content:space-between;border-top:.25mm solid #CCCEE8;padding-top:3.4mm}
.f0{font-family:Montserrat;font-weight:700;font-size:4.4pt;letter-spacing:.22em;color:#4B59C4;margin-bottom:2mm}
.f1{font-family:Montserrat;font-weight:800;font-size:7pt}.f2{font-size:6pt;color:${TX};margin-top:1.6mm}
.fn{font-size:4.4pt;color:#8a857c;margin-top:3mm}
`;
const qrBlock=label=>`<div class="qrp"><div class="q">${qr}</div><div class="l tr">${label}</div></div>`;
const front=`<div class="page" id="front"><img class="fimg" id="fimg" src="${b64('front_img.png','image/png')}">
 <div class="abs" style="left:9mm;top:9mm;background:rgba(250,247,241,.94);border-radius:2.4mm;padding:2.6mm 3mm">${plain(30)}</div>
 ${qrBlock('ANGEBOT WÄHLEN')}
 <div class="stack" id="fs" style="bottom:9mm;gap:5.4mm">
  <div><div class="ey tr">WIR LADEN DICH EIN</div><div class="h1 tr" id="fh" style="font-size:10.4mm;margin-top:4mm">NEUERÖFFNUNG</div><div class="h1 tr" style="font-size:5.6mm;margin-top:3mm;letter-spacing:-.02em">IN FELDBACH</div></div>
  <div style="display:flex;flex-direction:column;gap:3.4mm"><div class="pill tr">FREITAG<i></i>15. JÄNNER 2027<i></i>18 UHR</div><div class="adr">${pin(BL)}<span class="tr">Ungarstraße 4 · 8330 Feldbach</span></div></div>
  <div class="offer">
   <div class="feat"><div class="fe tr">UNSER HERZSTÜCK</div><div class="ft tr">Reformer Pilates</div><div class="fd tr">Ganzkörpertraining in kleinen Gruppen – für jedes Level.</div></div>
   <div class="more"><span class="mh tr">AUSSERDEM</span><span class="tr">Matten-Pilates</span><i></i><span class="tr">Yoga</span><i></i><span class="tr">Bodyforming</span><i></i><span class="tr">Beckenbodentraining</span></div>
  </div>
 </div>
</div>`;
const back=`<div class="page" id="back">
 <div class="abs" style="left:10mm;top:11mm">${claim(44)}</div>
 ${qrBlock('ANGEBOT WÄHLEN')}
 <div class="stack" style="top:44mm;bottom:8mm;justify-content:space-between">
  <div><div class="ey tr" style="font-size:5.2pt;letter-spacing:.2em">ERÖFFNUNG · FR 15. JÄNNER 2027 · 18 UHR</div><div class="k" style="margin-top:3.6mm">Wir eröffnen – mit Spezial&shy;preisen auf alle regulären Preise.</div></div>
  <div class="vc"><div class="vl"><div class="ey tr" style="font-size:4.8pt;letter-spacing:.22em">GUTSCHEIN</div><div class="vbig tr" style="margin-top:3.4mm">−25%</div><div class="vsub" style="margin-top:2.6mm">auf deine<br>erste Einheit</div></div>
   <div class="vr"><div class="vt">Reformer Pilates, Matten-Pilates, Yoga, Bodyforming oder Beckenbodentraining – du wählst.</div><div class="vs">Einfach diese Karte im Studio abgeben.</div></div></div>
  <div class="gw"><div><div class="f0 tr">GEWINNSPIEL ZUR ERÖFFNUNG</div><div class="t">10er-Block Reformer Pilates &amp; 10er-Block Bodyforming + viele weitere Preise</div><div class="u tr">Mitmachen bis 15.01.2027 auf reformbar.at/gewinnspiel</div></div></div>
  <div><div class="fgrid"><div><div class="f0 tr">STUDIO</div><div class="f1 tr">Ungarstraße 4</div><div class="f2 tr">8330 Feldbach</div></div><div><div class="f0 tr">TELEFON &amp; WHATSAPP</div><div class="f1 tr">0676 6784 373</div><div class="f2 tr">studio@reformbar.at</div></div><div><div class="f0 tr">ONLINE</div><div class="f1 tr">reformbar.at</div><div class="f2 tr">@reformbar_studio</div></div></div>
  <div class="fn">Gutschein: 25 % auf den regulären Preis einer Einheit nach Wahl, gültig bis 28.02.2027, nur gegen Abgabe dieser Karte, 1× pro Person, nicht mit anderen Aktionen kombinierbar, keine Barablöse. Gewinnspiel ohne Kaufverpflichtung, Teilnahmebedingungen auf reformbar.at/gewinnspiel. Medieninhaber: Body Shift FLB GmbH, Ungarstraße 4, 8330 Feldbach.</div></div>
 </div>
</div>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${front}${back}</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage();
 await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>{const mm=v=>v*96/25.4;const fh=document.getElementById('fs').getBoundingClientRect(),pg=document.getElementById('front').getBoundingClientRect(),im=document.getElementById('fimg');
  /* Bild: natürliches Format, oben angesetzt */});
 fs.writeFileSync(path.join(G,'a6.html'),await p.content());
 await p.pdf({path:path.join(OUT,'Reformbar_TipOn-Card_A6_beidseitig_DRUCK_3mm-Beschnitt.pdf'),width:'111mm',height:'154mm',printBackground:true});
 const v=await br.newPage({deviceScaleFactor:1240/(105/25.4*96)});await v.setContent(await p.content(),{waitUntil:'load'});await v.evaluate(()=>document.fonts.ready);
 for(const [id,name] of [['front','Vorderseite'],['back','Rueckseite']]){const y=await v.evaluate(id=>document.getElementById(id).getBoundingClientRect().top+scrollY,id);
  await v.screenshot({path:path.join(OUT,`Reformbar_TipOn-Card_${name}_Vorschau.png`),fullPage:true,clip:{x:3*96/25.4,y:y+3*96/25.4,width:105*96/25.4,height:148*96/25.4}});}
 await br.close();})();
