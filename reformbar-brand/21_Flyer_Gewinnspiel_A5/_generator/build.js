// Reformbar Flyer A5 (148 x 210 mm, 3 mm Beschnitt): Eröffnung + Gewinnspiel, beidseitig
const fs=require('fs');const path=require('path');const {chromium}=require('playwright');
const G=__dirname, OUT=path.join(G,'..'), B=path.join(G,'..','..');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(G,f)).toString('base64');
const F=(n,fam,w)=>`@font-face{font-family:${fam};font-weight:${w};src:url(${b64('fnt/'+n,'font/ttf')}) format("truetype")}`;
const FONTS=F('m600.ttf','Montserrat',600)+F('m700.ttf','Montserrat',700)+F('m800.ttf','Montserrat',800)+F('i400.ttf','Inter',400)+F('i500.ttf','Inter',500)+F('i600.ttf','Inter',600);
const logo=fs.readFileSync(path.join(B,'01_Hauptlogo/SVG_Vektor/reformbar_hauptlogo_blau.svg'),'utf8').replace(/<\?xml[^>]*>/,'').replace(/<title>.*?<\/title>/,'').replace(/<svg [^>]*>/,'').replace('</svg>','');
const QD='/opt/node22/lib/node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode';const QR=require(QD),EC=require(QD+'/QRErrorCorrectLevel');
const qrSvg=(url,col)=>{const q=new QR(-1,EC.M);q.addData(url);q.make();const n=q.getModuleCount();let r='';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))r+=`<rect x="${x}" y="${y}" width="1.03" height="1.03"/>`;
 return `<svg viewBox="0 0 ${n} ${n}" style="width:100%;display:block"><g fill="${col}">${r}</g></svg>`;};
const s1=58/8368,X0=8,CAP1=9,cap1=1000*s1,rt1=CAP1+cap1+.32*cap1;
const claim=w=>`<svg viewBox="6 6 62 26" style="width:${w}mm;display:block;overflow:visible"><image href="${b64('alles_ist_kontur.png','image/png')}" x="6" y="6" width="64" height="12"/><g transform="translate(${X0-523*s1} ${rt1-733.5*s1}) scale(${s1})">${logo}</g></svg>`;
const plain=w=>`<svg viewBox="523 523 8368 1609" style="width:${w}mm;display:block">${logo}</svg>`;
const BL='#1A2DB8',CR='#FAF7F1',TX='#3d3a35',SOFT='#4B59C4',LINE='#D6D8EE';
const ADR='Ungarstraße 4 · 8330 Feldbach';
const PRIZE='10 Reformer-Einheiten';            // Preis – bitte bestätigen
const css=`${FONTS}
@page{size:154mm 216mm;margin:0}*{margin:0;padding:0;box-sizing:border-box}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:154mm;height:216mm;position:relative;overflow:hidden;background:${CR};color:${BL};font-family:Inter,sans-serif;page-break-after:always}
.abs{position:absolute}.tr{text-box:trim-both cap alphabetic}
.ey{font-family:Montserrat;font-weight:700;font-size:6.6pt;letter-spacing:.26em}
.h1{font-family:Montserrat;font-weight:800;letter-spacing:-.04em;line-height:1}
.stack{position:absolute;left:13mm;right:13mm;display:flex;flex-direction:column}
/* Vorderseite */
.fimg{position:absolute;top:0;left:0;width:154mm}
.pill{display:flex;align-items:center;justify-content:center;gap:6mm;background:${BL};color:#fff;border-radius:7mm;height:11mm;font-family:Montserrat;font-weight:800;font-size:11pt;white-space:nowrap}
.pill i{width:1.1mm;height:1.1mm;border-radius:50%;background:#AEB6F0;display:inline-block}
.adr{text-align:center;font-family:Montserrat;font-weight:600;font-size:9pt;margin-top:3.6mm}
.win{display:grid;grid-template-columns:1fr 25mm;gap:6mm;align-items:center;border:.5mm solid ${BL};border-radius:5mm;padding:4.8mm 5mm 4.8mm 6.4mm;background:#fff}
.win .e{font-family:Montserrat;font-weight:700;font-size:6pt;letter-spacing:.24em}
.win .k{font-family:Montserrat;font-weight:800;font-size:15pt;white-space:nowrap;letter-spacing:-.02em;line-height:1.12;margin-top:3.4mm}
.win .s{font-size:8pt;line-height:4.3mm;color:${TX};margin-top:2.6mm}
.win .cta{display:inline-flex;align-items:center;gap:2mm;margin-top:3.4mm;background:${BL};color:#fff;border-radius:5mm;height:7.4mm;padding:0 4.4mm;font-family:Montserrat;font-weight:800;font-size:7.6pt;letter-spacing:.04em}
.qrt{background:${BL};border-radius:3.6mm;padding:3mm}
.dots{display:flex;justify-content:space-between;align-items:center;font-family:Montserrat;font-weight:700;font-size:7.2pt;white-space:nowrap;border-top:.3mm solid ${LINE};padding-top:4mm}
.dots i{width:1mm;height:1mm;border-radius:50%;background:#AEB6F0;display:inline-block}
/* Rückseite */
.sec .ey{margin-bottom:6mm}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.step{background:#fff;border-radius:4.4mm;padding:5.6mm 4.6mm 5.4mm;display:flex;flex-direction:column;gap:3.4mm}
.num{width:8mm;height:8mm;border-radius:50%;background:${BL};color:#fff;display:flex;align-items:center;justify-content:center;font-family:Montserrat;font-weight:800;font-size:9pt}
.step b{font-family:Montserrat;font-weight:800;font-size:9.4pt;letter-spacing:-.01em;line-height:1.2}
.step span{font-size:7.6pt;line-height:4.1mm;color:${TX}}
.exp{display:flex;flex-direction:column;gap:3.8mm}
.exp div{display:flex;align-items:baseline;gap:3mm;font-size:9pt;color:${TX}}
.exp div:before{content:"";width:1.6mm;height:1.6mm;border-radius:50%;background:${BL};flex:none;transform:translateY(-.4mm)}
.exp b{font-family:Montserrat;font-weight:800;color:${BL};font-size:9.4pt}
.gift{display:grid;grid-template-columns:1fr 46mm;border-radius:4.4mm;overflow:hidden;background:#fff;min-height:33mm}
.gift .tx{padding:6mm 6mm 5.6mm;display:flex;flex-direction:column;justify-content:center;gap:3mm}
.gift .e{font-family:Montserrat;font-weight:700;font-size:5.8pt;letter-spacing:.22em}
.gift .k{font-family:Montserrat;font-weight:800;font-size:13pt;letter-spacing:-.02em}
.gift .s{font-size:7.8pt;line-height:4.3mm;color:${TX}}
.gift img{width:46mm;height:100%;object-fit:cover;object-position:45% 55%;display:block}
.foot{display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:5mm;align-items:end;border-top:.3mm solid ${LINE};padding-top:4.6mm}
.f0{font-family:Montserrat;font-weight:700;font-size:5.2pt;letter-spacing:.22em;color:${SOFT};margin-bottom:2.4mm}
.f1{font-family:Montserrat;font-weight:800;font-size:9.4pt}.f2{font-size:7.6pt;color:${TX};margin-top:2mm}
.fqr{width:17mm;background:${BL};border-radius:2.6mm;padding:1.8mm}
.fn{font-size:5.6pt;color:#8a857c;margin-top:3.6mm}
`;
const front=`<div class="page" id="front"><img class="fimg" id="fimg" src="${b64('front_img.png','image/png')}">
 <div class="abs" style="left:13mm;top:12mm">${plain(36)}</div>
 <div class="stack" id="fs" style="bottom:12mm;gap:6.4mm">
  <div><div class="ey tr">WIR LADEN DICH EIN</div><div class="h1 tr" id="fh" style="font-size:14.2mm;margin-top:5.6mm">NEUERÖFFNUNG</div><div class="h1 tr" style="font-size:8.4mm;margin-top:4mm;letter-spacing:-.02em">IN FELDBACH</div></div>
  <div><div class="pill tr">FREITAG<i></i>15. JÄNNER 2027<i></i>18 UHR</div><div class="adr tr">${ADR}</div></div>
  <div class="win"><div><div class="e tr">GEWINNSPIEL ZUR ERÖFFNUNG</div><div class="k">Gewinne<br>${PRIZE}!</div><div class="s">Code scannen, mitmachen und mit etwas Glück dein Training geschenkt bekommen.</div><div class="cta tr">JETZT SCANNEN &amp; MITMACHEN</div></div><div class="qrt">${qrSvg('https://reformbar.at','#FFFFFF')}</div></div>
  <div class="dots"><span>Reformer Pilates</span><i></i><span>Matten-Pilates</span><i></i><span>Yoga</span><i></i><span>Bodyforming</span><i></i><span>Beckenboden</span></div>
 </div>
</div>`;
const back=`<div class="page" id="back">
 <div class="abs" style="left:13mm;top:13mm">${claim(52)}</div>
 <div class="abs ey tr" style="right:13mm;top:17mm;text-align:right;line-height:1.9">15. JÄNNER 2027<br>18 UHR</div>
 <div class="stack" style="top:44mm;bottom:13mm;justify-content:space-between">
  <div class="sec"><div class="ey tr">SO EINFACH NIMMST DU TEIL</div>
   <div class="steps">
    <div class="step"><div class="num">1</div><b>QR-Code<br>scannen</b><span>Vorderseite oder unten – dauert nur Sekunden.</span></div>
    <div class="step"><div class="num">2</div><b>Kurz<br>eintragen</b><span>Name und Kontakt angeben – fertig.</span></div>
    <div class="step"><div class="num">3</div><b>Zur Eröffnung<br>kommen</b><span>Die Gewinner:innen ziehen wir am 15. Jänner.</span></div>
   </div></div>
  <div class="sec"><div class="ey tr">DAS ERWARTET DICH AM 15. JÄNNER</div>
   <div class="exp"><div><span><b>Reformer ausprobieren</b> – Studio kennenlernen, Fragen stellen</span></div><div><span><b>Eröffnungsangebote</b> – nur an diesem Abend</span></div><div><span><b>Getränke &amp; Schmankerl</b> – feier mit uns</span></div></div></div>
  <div class="gift"><div class="tx"><div class="e tr">NOCH BIS 24. DEZEMBER</div><div class="k tr">Schenk Bewegung.</div><div class="s">Gutscheine &amp; Geschenkboxen – im Studio oder auf reformbar.at</div></div><img src="${b64('gift.jpg','image/jpeg')}"></div>
  <div><div class="foot"><div><div class="f0 tr">TELEFON &amp; WHATSAPP</div><div class="f1 tr">0676 6784 373</div><div class="f2 tr">studio@reformbar.at</div></div><div><div class="f0 tr">ONLINE</div><div class="f1 tr">reformbar.at</div><div class="f2 tr">@reformbar_studio</div></div><div><div class="f0 tr">STUDIO</div><div class="f1 tr">Ungarstraße 4</div><div class="f2 tr">8330 Feldbach</div></div><div class="fqr">${qrSvg('https://reformbar.at','#FFFFFF')}</div></div>
   <div class="fn tr">Teilnahme ohne Kaufverpflichtung. Teilnahmebedingungen auf reformbar.at.</div></div>
 </div>
</div>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${front}${back}</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage();
 await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 console.log('fs-top-mm',await p.evaluate(()=>{const mm=v=>v*96/25.4;const fh=document.getElementById('fs').getBoundingClientRect(),pg=document.getElementById('front').getBoundingClientRect();
  return (fh.top-pg.top)*25.4/96;}));
 const page=await p.content();fs.writeFileSync(path.join(G,'flyer.html'),page);
 await p.pdf({path:path.join(OUT,'Reformbar_Flyer_Gewinnspiel_A5_beidseitig_DRUCK_3mm-Beschnitt.pdf'),width:'154mm',height:'216mm',printBackground:true});
 const v=await br.newPage({deviceScaleFactor:1748/(148/25.4*96)});await v.setContent(page,{waitUntil:'load'});await v.evaluate(()=>document.fonts.ready);
 for(const [id,name] of [['front','Vorderseite'],['back','Rueckseite']]){const y=await v.evaluate(id=>document.getElementById(id).getBoundingClientRect().top+scrollY,id);
  await v.screenshot({path:path.join(OUT,`Reformbar_Flyer_Gewinnspiel_${name}_Vorschau.png`),fullPage:true,clip:{x:3*96/25.4,y:y+3*96/25.4,width:148*96/25.4,height:210*96/25.4}});}
 await br.close();})();
