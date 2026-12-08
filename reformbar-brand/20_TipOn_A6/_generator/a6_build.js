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
const CH='#F8E1C5';
const pin=c=>`<svg viewBox="0 0 24 24" style="width:2.8mm;height:2.8mm;flex:none"><path d="M12 22s-7-6.1-7-12a7 7 0 0 1 14 0c0 5.9-7 12-7 12z" fill="${c}"/><circle cx="12" cy="10" r="2.6" fill="${BL}"/></svg>`;
const css=`${FONTS}
@page{size:111mm 154mm;margin:0}*{margin:0;padding:0;box-sizing:border-box}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:111mm;height:154mm;position:relative;overflow:hidden;background:${CR};color:${BL};font-family:Inter,sans-serif;page-break-after:always}
.abs{position:absolute}.tr{text-box:trim-both cap alphabetic}
.ey{font-family:Montserrat;font-weight:700;font-size:5.6pt;letter-spacing:.26em}
.h1{font-family:Montserrat;font-weight:800;letter-spacing:-.04em;line-height:1}
.qrp{position:absolute;right:10mm;top:10mm;width:22mm;background:rgba(250,247,241,.95);border-radius:2.4mm;padding:2mm 2mm 2.4mm;display:flex;flex-direction:column;align-items:center}
.qrp div{font-family:Montserrat;font-weight:800;font-size:4.2pt;letter-spacing:.08em;margin-top:1.8mm;text-align:center;line-height:1.35}
/* Vorderseite */
.photo{position:absolute;left:0;top:0;width:111mm;height:100mm;object-fit:cover;object-position:30% 45%}
.panel{position:absolute;left:0;right:0;bottom:0;height:66mm;background:${BL};color:#fff;border-radius:7mm 7mm 0 0;padding:9mm 10mm 0}
.panel .ey{color:${CH}}
.pill{display:flex;align-items:center;justify-content:center;gap:5mm;border:.45mm solid ${CH};border-radius:5mm;height:8.6mm;padding:0 4.4mm;font-family:Montserrat;font-weight:800;font-size:8.6pt;white-space:nowrap}
.pill i,.dots i{width:.9mm;height:.9mm;border-radius:50%;background:${CH};display:inline-block}
.adr{display:flex;align-items:center;gap:1.4mm;font-family:Montserrat;font-weight:600;font-size:7.2pt}
.dots{position:absolute;left:10mm;right:10mm;bottom:6.6mm;display:flex;justify-content:space-between;align-items:center;font-family:Montserrat;font-weight:700;font-size:5.6pt;color:${CH};white-space:nowrap;border-top:.25mm solid rgba(248,225,197,.35);padding-top:3.4mm}
/* Rückseite */
.cta{position:absolute;left:10mm;right:10mm;top:37mm;background:${BL};color:#fff;border-radius:5mm;padding:6mm;display:grid;grid-template-columns:27mm 1fr;gap:5.5mm;align-items:center}
.cta .qrw{background:#fff;border-radius:2.4mm;padding:1.6mm}
.cta .e{font-family:Montserrat;font-weight:700;font-size:5pt;letter-spacing:.2em;color:${CH}}
.cta .k{font-family:Montserrat;font-weight:800;font-size:12.5pt;line-height:1.18;letter-spacing:-.02em;margin-top:3mm}
.cta .s{font-size:6.4pt;line-height:3.6mm;color:${CH};margin-top:2.8mm}
.cta .p{font-family:Montserrat;font-weight:800;font-size:10pt;margin-top:1.6mm}
.gz{position:absolute;left:10mm;right:10mm;top:86mm;height:36mm}
.gz img{position:absolute;right:0;top:0;width:52mm;height:36mm;object-fit:cover;object-position:45% 55%;border-radius:4mm}
.ticket{position:absolute;left:0;top:6mm;width:52mm;background:${CH};border-radius:2.6mm;transform:rotate(-4deg);border:.3mm solid rgba(26,45,184,.2);padding:4.6mm 4.4mm 4.2mm;z-index:2}
.ticket:before,.ticket:after{content:"";position:absolute;top:50%;width:4mm;height:4mm;margin-top:-2mm;border-radius:50%;background:${CR}}
.ticket:before{left:-2mm}.ticket:after{right:-2mm}
.ticket .e{font-family:Montserrat;font-weight:700;font-size:4.8pt;letter-spacing:.18em}
.ticket .k{font-family:Montserrat;font-weight:800;font-size:11pt;letter-spacing:-.02em;line-height:1.12;margin-top:2.4mm}
.ticket .s{font-size:5.8pt;line-height:3.2mm;color:#4B59C4;margin-top:2.2mm}
.badge{position:absolute;right:-2mm;top:-4mm;width:13mm;height:13mm;border-radius:50%;background:${BL};color:#fff;font-family:Montserrat;font-weight:800;font-size:8.4pt;display:flex;align-items:center;justify-content:center;transform:rotate(10deg);z-index:3;border:.6mm solid ${CR}}
.fgrid{position:absolute;left:10mm;right:10mm;bottom:11mm;display:flex;justify-content:space-between;border-top:.25mm solid #CCCEE8;padding-top:3.4mm}
.f0{font-family:Montserrat;font-weight:700;font-size:4.4pt;letter-spacing:.22em;color:#4B59C4;margin-bottom:2mm}
.f1{font-family:Montserrat;font-weight:800;font-size:7pt}.f2{font-size:6pt;color:${TX};margin-top:1.6mm}
.fn{position:absolute;left:10mm;right:10mm;bottom:5.6mm;font-size:4.4pt;color:#8a857c}
`;
const front=`<div class="page" id="front"><img class="photo" style="height:96mm" src="${b64('front_photo.jpg','image/jpeg')}">
 <div class="abs" style="left:10mm;top:11mm;background:rgba(250,247,241,.92);border-radius:2.4mm;padding:2.4mm 3mm">${plain(30)}</div>
 <div class="qrp">${qr}<div>ERSTES TRAINING<br>SICHERN</div></div>
 <div class="panel">
  <div class="ey tr">WIR LADEN DICH EIN</div>
  <div class="h1 tr" style="font-size:10.4mm;margin-top:4.4mm">NEUERÖFFNUNG</div>
  <div class="h1 tr" style="font-size:5.6mm;margin-top:3mm;letter-spacing:-.02em;color:${CH}">IN FELDBACH</div>
  <div style="display:flex;flex-direction:column;gap:3.2mm;margin-top:6mm"><div class="pill tr">FREITAG<i></i>15. JÄNNER 2027<i></i>18 UHR</div><div class="adr">${pin(CH)}<span class="tr">Ungarstraße 2–4 · 8330 Feldbach</span></div></div>
  <div class="dots"><span>Reformer Pilates</span><i></i><span>Matten-Pilates</span><i></i><span>Yoga</span><i></i><span>Bodyforming</span><i></i><span>Beckenboden</span></div>
 </div>
</div>`;
const back=`<div class="page" id="back">
 <div class="abs" style="left:10mm;top:11mm">${claim(46)}</div>
 <div class="cta"><div class="qrw">${qr}</div><div><div class="e tr">ERÖFFNUNG · 15.01.2027 · 18 UHR</div><div class="k">Sei dabei &amp; sichere dir dein erstes Training!</div><div class="s">QR-Code scannen, anrufen oder per WhatsApp:</div><div class="p tr">0676 6784 373</div></div></div>
 <div class="gz"><img src="${b64('gift.jpg','image/jpeg')}"><div class="badge">−20%*</div>
  <div class="ticket"><div class="e tr">LAST-MINUTE · BIS 24.12.</div><div class="k">Noch ein<br>Geschenk gesucht?</div><div class="s">Gutscheine, Geschenkboxen &amp; Kombipakete – ganz nach Wunsch.</div></div></div>
 <div class="fgrid"><div><div class="f0 tr">STUDIO</div><div class="f1 tr">Ungarstraße 2–4</div><div class="f2 tr">8330 Feldbach</div></div><div><div class="f0 tr">KONTAKT</div><div class="f1 tr">0676 6784 373</div><div class="f2 tr">studio@reformbar.at</div></div><div><div class="f0 tr">ONLINE</div><div class="f1 tr">reformbar.at</div><div class="f2 tr">Termine &amp; Geschenke</div></div></div>
 <div class="fn tr">* Eröffnungsangebot bis 24.12.: 20 % auf Merch in der Geschenkbox ab 3 Produkten, nicht auf Wertgutscheine.</div>
</div>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${front}${back}</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage();
 await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 fs.writeFileSync(path.join(G,'a6.html'),await p.content());
 await p.pdf({path:path.join(OUT,'Reformbar_TipOn-Card_A6_beidseitig_DRUCK_3mm-Beschnitt.pdf'),width:'111mm',height:'154mm',printBackground:true});
 const v=await br.newPage({deviceScaleFactor:1240/(105/25.4*96)});await v.setContent(await p.content(),{waitUntil:'load'});await v.evaluate(()=>document.fonts.ready);
 for(const [id,name] of [['front','Vorderseite'],['back','Rueckseite']]){const y=await v.evaluate(id=>document.getElementById(id).getBoundingClientRect().top+scrollY,id);
  await v.screenshot({path:path.join(OUT,`Reformbar_TipOn-Card_${name}_Vorschau.png`),fullPage:true,clip:{x:3*96/25.4,y:y+3*96/25.4,width:105*96/25.4,height:148*96/25.4}});}
 await br.close();})();
