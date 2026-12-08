// Reformbar Tip-on-Card A6 (105 x 148 mm, 3 mm Beschnitt), beidseitig
const fs=require('fs');const path=require('path');const {chromium}=require('playwright');
const G=__dirname, OUT=path.join(G,'..'), B=path.join(G,'..','..');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(G,f)).toString('base64');
const F=(n,fam,w)=>`@font-face{font-family:${fam};font-weight:${w};src:url(${b64('fnt/'+n,'font/ttf')}) format("truetype")}`;
const FONTS=F('m600.ttf','Montserrat',600)+F('m700.ttf','Montserrat',700)+F('m800.ttf','Montserrat',800)+F('i400.ttf','Inter',400)+F('i500.ttf','Inter',500)+F('i600.ttf','Inter',600);
const logo=fs.readFileSync(path.join(B,'01_Hauptlogo/SVG_Vektor/reformbar_hauptlogo_blau.svg'),'utf8').replace(/<\?xml[^>]*>/,'').replace(/<title>.*?<\/title>/,'').replace(/<svg [^>]*>/,'').replace('</svg>','');
// QR
const QD='/opt/node22/lib/node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode';const QR=require(QD),EC=require(QD+'/QRErrorCorrectLevel');
const q=new QR(-1,EC.M);q.addData('https://reformbar.at');q.make();const n=q.getModuleCount();let r='';
for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))r+=`<rect x="${x}" y="${y}" width="1.03" height="1.03"/>`;
const qr=`<svg viewBox="-1 -1 ${n+2} ${n+2}" style="width:100%;display:block"><g fill="#1A2DB8">${r}</g></svg>`;
// Claim-Logo (gleiche Geometrie wie A5, als Block skaliert)
const s1=58/8368,X0=8,CAP1=9,cap1=1000*s1,rt1=CAP1+cap1+.32*cap1;
const claim=w=>`<svg viewBox="6 6 62 26" style="width:${w}mm;display:block;overflow:visible"><image href="${b64('alles_ist_kontur.png','image/png')}" x="6" y="6" width="64" height="12"/><g transform="translate(${X0-523*s1} ${rt1-733.5*s1}) scale(${s1})">${logo}</g></svg>`;
const plain=w=>`<svg viewBox="523 523 8368 1609" style="width:${w}mm;display:block">${logo}</svg>`;
const BL='#1A2DB8',CR='#FAF7F1',TX='#3d3a35';
const css=`${FONTS}
@page{size:111mm 154mm;margin:0}*{margin:0;padding:0;box-sizing:border-box}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:111mm;height:154mm;position:relative;overflow:hidden;background:${CR};color:${BL};font-family:Inter,sans-serif;page-break-after:always}
.t{position:absolute;left:3mm;top:3mm;width:105mm;height:148mm}
.abs{position:absolute}.tr{text-box:trim-both cap alphabetic}
.mont{font-family:Montserrat}
.ey{font-family:Montserrat;font-weight:700;font-size:5.6pt;letter-spacing:.26em}
/* Vorderseite */
.fimg{position:absolute;left:0;top:0;width:111mm}
.fstack{position:absolute;left:7mm;right:7mm;bottom:21mm;display:flex;flex-direction:column;gap:4.2mm}
.h1{font-family:Montserrat;font-weight:800;letter-spacing:-.04em;line-height:1}
.when{border:.5mm solid ${BL};border-radius:4mm;padding:3.2mm 0 3mm;display:flex;flex-direction:column;align-items:center;gap:2.2mm}
.w1{display:flex;align-items:center;gap:4mm;font-family:Montserrat;font-weight:800;font-size:9pt}
.w1 i,.dots i{width:.9mm;height:.9mm;border-radius:50%;background:#8C95DD;display:inline-block}
.w2{font-family:Montserrat;font-weight:600;font-size:7pt;letter-spacing:.02em}
.dots{display:flex;flex-wrap:nowrap;white-space:nowrap;align-items:center;justify-content:space-between;font-family:Montserrat;font-weight:700;font-size:5.9pt}
.cta{position:absolute;left:0;right:0;bottom:0;height:17mm;background:${BL};color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 10mm 3mm}
.cta b{font-family:Montserrat;font-weight:800;font-size:10.5pt;letter-spacing:-.01em}
.cta span{font-size:6.6pt;color:#F8E1C5;display:block;margin-top:1.8mm}
.arrow{width:8mm;height:8mm;border-radius:50%;background:#fff;color:${BL};display:flex;align-items:center;justify-content:center;font-family:Montserrat;font-weight:800;font-size:10pt}
/* Rückseite */
.bstack{position:absolute;left:7mm;right:7mm;top:17mm;bottom:23mm;display:flex;flex-direction:column;justify-content:space-evenly}
.qrbox{display:grid;grid-template-columns:33mm 1fr;gap:5mm;align-items:center;background:#fff;border:.4mm solid rgba(26,45,184,.18);border-radius:4mm;padding:5.5mm 5mm}
.qrbox .k{font-family:Montserrat;font-weight:800;font-size:11.5pt;line-height:1.25;letter-spacing:-.01em}
.qrbox .k1q{font-family:Montserrat;font-weight:700;font-size:5pt;letter-spacing:.14em;color:#4B59C4;margin-bottom:3mm;white-space:nowrap}
.qrbox .s{font-size:6.8pt;line-height:3.9mm;color:${TX};margin-top:2.4mm}
.qrbox .p{font-family:Montserrat;font-weight:800;font-size:8.4pt;margin-top:2.6mm}
.gift{display:grid;grid-template-columns:1fr 38mm;min-height:46mm;background:${BL};color:#fff;border-radius:4mm;overflow:hidden;position:relative}
.gift .tx{padding:6mm 4mm 5.6mm 5.5mm;display:flex;flex-direction:column;justify-content:center;gap:3.2mm}
.gift .k1{font-family:Montserrat;font-weight:700;font-size:5.4pt;letter-spacing:.22em;color:#F8E1C5}
.gift .k2{font-family:Montserrat;font-weight:800;font-size:14pt;letter-spacing:-.02em;line-height:1.15}
.gift .k3{font-size:6.8pt;line-height:3.9mm;color:#F8E1C5}
.gift img{width:38mm;height:100%;object-fit:cover;object-position:40% 60%;display:block}
.badge{position:absolute;right:29mm;top:3.4mm;background:#F8E1C5;color:${BL};font-family:Montserrat;font-weight:800;font-size:9pt;width:13mm;height:13mm;border-radius:50%;display:flex;align-items:center;justify-content:center;transform:rotate(-8deg)}
.foot{position:absolute;left:7mm;right:7mm;bottom:8mm;display:flex;justify-content:space-between;align-items:flex-end;border-top:.25mm solid #CCCEE8;padding-top:3.4mm}
.foot .a{font-family:Montserrat;font-weight:800;font-size:7.4pt}.foot .b{font-size:6.4pt;color:${TX};margin-top:1.6mm}
.fn{position:absolute;left:7mm;right:7mm;bottom:4.2mm;font-size:4.6pt;color:#8a857c}
`;
const front=`<div class="page" id="front"><img class="fimg" id="fimg" src="${b64('front_img.png','image/png')}"><div class="t">
 <div class="abs" style="left:6mm;top:6mm">${claim(38)}</div>
 <div class="fstack" id="fs">
  <div><div class="ey tr" style="margin-bottom:3.4mm">WIR LADEN DICH EIN</div><div class="h1 tr" id="fh" style="font-size:10.6mm">NEUERÖFFNUNG</div><div class="h1 tr" style="font-size:6mm;margin-top:2.4mm;letter-spacing:-.02em">IN FELDBACH</div></div>
  <div class="when"><div class="w1 tr">FREITAG<i></i>15. JÄNNER 2027<i></i>18 UHR</div><div class="w2 tr">Ungarstraße 2–4 · 8330 Feldbach</div></div>
  <div class="dots"><span>Reformer Pilates</span><i></i><span>Matten-Pilates</span><i></i><span>Yoga</span><i></i><span>Bodyforming</span><i></i><span>Beckenboden</span></div>
 </div>
</div>
 <div class="cta"><div><b class="tr">Komm vorbei &amp; feier mit uns!</b><span class="tr">Mehr auf der Rückseite</span></div><div class="arrow"><svg viewBox="0 0 24 24" style="width:4.2mm;height:4.2mm"><path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="#1A2DB8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
</div>`;
const back=`<div class="page" id="back"><div class="t">
 <div class="abs" style="left:7mm;top:7mm">${plain(30)}</div>
 <div class="abs ey tr" style="right:7mm;top:9mm">DEIN STUDIO IN FELDBACH</div>
 <div class="bstack">
  <div class="qrbox"><div>${qr}</div><div><div class="k1q tr">ERÖFFNUNG · FR 15.01.2027 · 18 UHR</div><div class="k">Sei dabei &amp; sichere dir dein erstes Training.</div><div class="s">QR-Code scannen oder anrufen bzw. per WhatsApp schreiben:</div><div class="p tr">0676 6784 373</div></div></div>
  <div class="gift"><div class="tx"><div class="k1 tr">LAST-MINUTE · BIS 24.12.</div><div class="k2">Noch kein<br>Geschenk?</div><div class="k3">Gutscheine, Geschenkboxen &amp; Kombipakete – ganz nach Wunsch.<br>Im Studio oder auf reformbar.at</div></div><img src="${b64('gift.jpg','image/jpeg')}"></div>
 </div>
 <div class="badge">−20%*</div>
 <div class="foot"><div><div class="a tr">reformbar.at</div><div class="b tr">studio@reformbar.at</div></div><div style="text-align:right"><div class="a tr">Ungarstraße 2–4</div><div class="b tr">8330 Feldbach</div></div></div>
 <div class="fn tr">* Eröffnungsangebot bis 24.12.: 20 % auf Merch in der Geschenkbox ab 3 Produkten, nicht auf Wertgutscheine.</div>
</div></div>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${front}${back}</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage();
 await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 // Bild so setzen, dass es kurz über der Überschrift ausläuft
 await p.evaluate(()=>{const mm=v=>v*96/25.4;const fs=document.getElementById('fs').getBoundingClientRect(),pg=document.getElementById('front').getBoundingClientRect(),im=document.getElementById('fimg');
  const h=im.getBoundingClientRect().height; im.style.top=(fs.top-pg.top+mm(10)-h)+'px';});
 const badge=await p.evaluate(()=>{const g=document.querySelector('.gift').getBoundingClientRect(),b=document.getElementById('back').getBoundingClientRect();return (g.top-b.top)*25.4/96});
 await p.evaluate(t=>{document.querySelector('.badge').style.top=(t-3-4)+'mm'},badge);
 fs.writeFileSync(path.join(G,'a6.html'),await p.content());
 await p.pdf({path:path.join(OUT,'Reformbar_TipOn-Card_A6_beidseitig_DRUCK_3mm-Beschnitt.pdf'),width:'111mm',height:'154mm',printBackground:true});
 const v=await br.newPage({deviceScaleFactor:1240/(105/25.4*96)});await v.setContent(await p.content(),{waitUntil:'load'});await v.evaluate(()=>document.fonts.ready);
 for(const [id,name] of [['front','Vorderseite'],['back','Rueckseite']]){const y=await v.evaluate(id=>document.getElementById(id).getBoundingClientRect().top+scrollY,id);
  await v.screenshot({path:path.join(OUT,`Reformbar_TipOn-Card_${name}_Vorschau.png`),fullPage:true,clip:{x:3*96/25.4,y:y+3*96/25.4,width:105*96/25.4,height:148*96/25.4}});}
 await br.close();})();
