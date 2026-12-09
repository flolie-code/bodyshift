// Reformbar Flyer A5 (148 x 210 mm, 3 mm Beschnitt): Eröffnung + Angebote + Gewinnspiel + Weihnachtsgeschenke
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
const URL_WEB='https://reformbar.at/buchen/?utm_source=flyer&utm_medium=a5', URL_GW='https://reformbar.at/gewinnspiel/?utm_source=flyer&utm_medium=a5';
const s1=58/8368,X0=8,CAP1=9,cap1=1000*s1,rt1=CAP1+cap1+.32*cap1;
const claim=w=>`<svg viewBox="6 6 62 26" style="width:${w}mm;display:block;overflow:visible"><image href="${b64('alles_ist_kontur.png','image/png')}" x="6" y="6" width="64" height="12"/><g transform="translate(${X0-523*s1} ${rt1-733.5*s1}) scale(${s1})">${logo}</g></svg>`;
const plain=w=>`<svg viewBox="523 523 8368 1609" style="width:${w}mm;display:block">${logo}</svg>`;
const BL='#1A2DB8',CR='#FAF7F1',TX='#3d3a35',SOFT='#4B59C4',LINE='#D6D8EE';
const css=`${FONTS}
@page{size:154mm 216mm;margin:0}*{margin:0;padding:0;box-sizing:border-box}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:154mm;height:216mm;position:relative;overflow:hidden;background:${CR};color:${BL};font-family:Inter,sans-serif;page-break-after:always}
.abs{position:absolute}.tr{text-box:trim-both cap alphabetic}
.ey{font-family:Montserrat;font-weight:700;font-size:6.4pt;letter-spacing:.26em}
.h1{font-family:Montserrat;font-weight:800;letter-spacing:-.04em;line-height:1}
.stack{position:absolute;left:13mm;right:13mm;display:flex;flex-direction:column}
/* Vorderseite */
.fimg{position:absolute;left:0;top:0;width:154mm}
.pill{display:flex;align-items:center;justify-content:center;gap:5.5mm;border:.55mm solid ${BL};border-radius:6mm;height:10.4mm;font-family:Montserrat;font-weight:800;font-size:10.4pt;white-space:nowrap}
.pill i{width:1mm;height:1mm;border-radius:50%;background:#AEB6F0;display:inline-block}
.adr{text-align:center;font-family:Montserrat;font-weight:600;font-size:8.4pt;margin-top:3.4mm}
.offers{display:grid;grid-template-columns:1fr 1fr;gap:4.2mm 7mm}
.of{display:grid;grid-template-columns:6.4mm 1fr;gap:2.6mm;align-items:baseline}
.of .n{font-family:Montserrat;font-weight:800;font-size:7pt;color:${SOFT}}
.of b{font-family:Montserrat;font-weight:800;font-size:9.4pt;letter-spacing:-.01em;display:block}
.of span{font-size:7.4pt;line-height:3.9mm;color:${TX};display:block;margin-top:1.6mm}

.gw{display:grid;grid-template-columns:1fr 17mm;gap:5mm;align-items:center;background:#fff;border-radius:4mm;padding:3.8mm 4mm 3.8mm 5.4mm}
.gw .e{font-family:Montserrat;font-weight:700;font-size:5.4pt;letter-spacing:.22em;color:${SOFT}}
.gw .k{font-family:Montserrat;font-weight:800;font-size:10pt;letter-spacing:-.01em;margin-top:2.6mm}
.gw .s{font-size:6.8pt;color:${TX};margin-top:2.2mm}
/* Rückseite */
.sec .ey{margin-bottom:5.4mm}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:4.6mm}
.step{background:#fff;border-radius:4mm;padding:4.4mm 4.2mm 4.4mm;display:flex;flex-direction:column;gap:2.6mm}
.num{width:7mm;height:7mm;border-radius:50%;background:${BL};color:#fff;display:flex;align-items:center;justify-content:center;font-family:Montserrat;font-weight:800;font-size:8.4pt}
.step b{font-family:Montserrat;font-weight:800;font-size:9pt;letter-spacing:-.01em;line-height:1.2}
.step span{font-size:6.9pt;line-height:3.7mm;color:${TX}}
.prize{font-family:Montserrat;font-weight:800;font-size:12.5pt;letter-spacing:-.02em;margin:-1mm 0 0}
.psub{font-family:Montserrat;font-weight:700;font-size:8.4pt;margin:2.6mm 0 4.6mm;color:#4B59C4}
.exp3{display:grid;grid-template-columns:repeat(3,1fr);gap:4.6mm}.exp3>div{border-left:.6mm solid ${BL};padding-left:3mm;display:flex;flex-direction:column;gap:2.2mm}.exp3 b{font-family:Montserrat;font-weight:800;font-size:8pt;white-space:nowrap}.exp3 span{font-size:7pt;color:${TX}}
.exp{display:flex;flex-direction:column;gap:3.4mm}
.exp div{display:flex;align-items:baseline;gap:3mm;font-size:8.6pt;color:${TX}}
.exp div:before{content:"";width:1.5mm;height:1.5mm;border-radius:50%;background:${BL};flex:none;transform:translateY(-.4mm)}
.exp b{font-family:Montserrat;font-weight:800;color:${BL}}
.xmas{display:grid;grid-template-columns:1fr 50mm;border-radius:4.4mm;overflow:hidden;background:#fff}
.xmas .tx{padding:5.4mm 5mm 5mm 6mm;display:flex;flex-direction:column;justify-content:center;gap:2.8mm}
.xmas .e{font-family:Montserrat;font-weight:700;font-size:5.6pt;letter-spacing:.2em;color:${SOFT}}
.xmas .k{font-family:Montserrat;font-weight:800;font-size:13.5pt;letter-spacing:-.02em;line-height:1.12}
.xmas .s{font-size:7.4pt;line-height:4mm;color:${TX}}
.xmas img{width:50mm;height:100%;object-fit:cover;object-position:38% 55%;display:block}
.foot{display:grid;grid-template-columns:1fr 1fr 1fr 19mm;gap:4.4mm;align-items:end;border-top:.3mm solid ${LINE};padding-top:4.6mm}
.f0{font-family:Montserrat;font-weight:700;font-size:5pt;letter-spacing:.22em;color:${SOFT};margin-bottom:2.4mm}
.f1{font-family:Montserrat;font-weight:800;font-size:9pt}.f2{font-size:7.2pt;color:${TX};margin-top:2mm}
.fqr{display:flex;flex-direction:column;align-items:center}
.fqr .q{width:19mm}.fqr .l{font-family:Montserrat;font-weight:800;font-size:4.4pt;letter-spacing:.1em;margin-top:1.8mm;white-space:nowrap}
.fn{font-size:5.4pt;color:#8a857c;margin-top:3.4mm}
`;
const front=`<div class="page" id="front"><img class="fimg" id="fimg" src="${b64('front_img.png','image/png')}">
 <div class="abs" style="left:13mm;top:13mm">${plain(36)}</div>
 <div class="stack" id="fs" style="bottom:12mm;gap:6.4mm">
  <div><div class="ey tr">WIR LADEN DICH EIN</div><div class="h1 tr" id="fh" style="font-size:14.2mm;margin-top:5.2mm">NEUERÖFFNUNG</div><div class="h1 tr" style="font-size:8mm;margin-top:3.8mm;letter-spacing:-.02em">IN FELDBACH</div></div>
  <div><div class="pill tr">FREITAG<i></i>15. JÄNNER 2027<i></i>18 UHR</div><div class="adr tr">Ungarstraße 4 · 8330 Feldbach</div></div>
  <div class="offers">
   <div class="of top"><span class="n tr">01</span><div><b class="tr">Reformer Pilates</b><span>Ganzkörpertraining in kleinen Gruppen.</span></div></div>
   <div class="of"><span class="n tr">02</span><div><b class="tr">Matten-Pilates</b><span>Starke Mitte, bessere Haltung.</span></div></div>
   <div class="of"><span class="n tr">03</span><div><b class="tr">Yoga</b><span>Beweglichkeit, Atem &amp; Ruhe.</span></div></div>
   <div class="of"><span class="n tr">04</span><div><b class="tr">Bodyforming</b><span>Formen &amp; Abnehmen mit moderner Technologie.</span></div></div>
   <div class="of"><span class="n tr">05</span><div><b class="tr">Beckenbodentraining</b><span>28 Minuten entspannt im Sitzen.</span></div></div>
   <div class="of"><span class="n tr">+</span><div><b class="tr">Gruppenkurse</b><span>Reformer, Matte &amp; Yoga in kleinen Gruppen.</span></div></div>
  </div>
  <div class="gw"><div><div class="e tr">GEWINNSPIEL ZUR ERÖFFNUNG</div><div class="k tr">10er-Block Reformer Pilates &amp; 10er-Block Bodyforming gewinnen!</div><div class="s tr">+ viele weitere Preise. Scannen &amp; bis 15. Jänner mitmachen.</div></div><div>${qrSvg(URL_GW,BL)}</div></div>
 </div>
</div>`;
const back=`<div class="page" id="back">
 <div class="abs" style="left:13mm;top:13mm">${claim(50)}</div>
 <div class="abs" style="right:13mm;top:15mm;text-align:right"><div class="ey tr" style="font-size:5.6pt">ERÖFFNUNG</div><div class="h1 tr" style="font-size:5.4mm;margin-top:3mm;letter-spacing:-.02em">15.01.2027</div><div class="ey tr" style="font-size:5.6pt;margin-top:3mm">18 UHR</div></div>
 <div class="stack" style="top:44mm;bottom:12mm;justify-content:space-between">
  <div class="sec"><div class="ey tr">GEWINNSPIEL ZUR ERÖFFNUNG</div><div class="prize tr">10er-Block Reformer Pilates &amp; 10er-Block Bodyforming</div><div class="psub tr">+ viele weitere Preise</div>
   <div class="steps">
    <div class="step"><div class="num">1</div><b>QR-Code<br>scannen</b><span>Auf der Vorderseite oder reformbar.at/gewinnspiel</span></div>
    <div class="step"><div class="num">2</div><b>Bis 15. Jänner<br>eintragen</b><span>Name und Kontakt angeben – fertig.</span></div>
    <div class="step"><div class="num">3</div><b>Gewinn bis<br>31. Jänner</b><span>Wir verlosen und benachrichtigen die Gewinner:innen.</span></div>
   </div></div>
  <div class="sec"><div class="ey tr">DAS ERWARTET DICH AM 15. JÄNNER</div>
   <div class="exp3"><div><b class="tr">Studio kennenlernen</b><span class="tr">Reformer ausprobieren</span></div><div><b class="tr">Eröffnungsangebote</b><span class="tr">Spezialpreise auf alle regulären Preise</span></div><div><b class="tr">Getränke &amp; Schmankerl</b><span class="tr">feier mit uns</span></div></div></div>
  <div class="xmas"><div class="tx"><div class="e tr">WEIHNACHTSGESCHENKE · BIS 24.12.</div><div class="k">Schenk Bewegung<br>zu Weihnachten.</div><div class="s">Gutscheine &amp; Geschenkboxen – ganz nach Wunsch zusammengestellt. Im Studio oder auf reformbar.at/geschenke</div></div><img src="${b64('gift.jpg','image/jpeg')}"></div>
  <div><div class="foot"><div><div class="f0 tr">TELEFON &amp; WHATSAPP</div><div class="f1 tr">0676 6784 373</div><div class="f2 tr">studio@reformbar.at</div></div><div><div class="f0 tr">ONLINE</div><div class="f1 tr">reformbar.at</div><div class="f2 tr">@reformbar_studio</div></div><div><div class="f0 tr">STUDIO</div><div class="f1 tr">Ungarstraße 4</div><div class="f2 tr">8330 Feldbach</div></div><div class="fqr"><div class="q">${qrSvg(URL_WEB,BL)}</div><div class="l tr">BUCHEN</div></div></div>
   <div class="fn tr">Teilnahme ohne Kaufverpflichtung bis 15.01.2027. Ziehung bis 31.01.2027, Benachrichtigung per E-Mail oder Telefon. Teilnahmebedingungen auf reformbar.at/gewinnspiel. Medieninhaber: Body Shift FLB GmbH, Ungarstraße 4, 8330 Feldbach.</div></div>
 </div>
</div>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${front}${back}</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage();
 await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>{const fh=document.getElementById('fs').getBoundingClientRect(),pg=document.getElementById('front').getBoundingClientRect();const im=document.getElementById('fimg');im.style.top=(fh.top-pg.top+30-im.getBoundingClientRect().height)+'px';});
 console.log('fs-top-mm',await p.evaluate(()=>{const fh=document.getElementById('fs').getBoundingClientRect(),pg=document.getElementById('front').getBoundingClientRect();return (fh.top-pg.top)*25.4/96;}));
 const page=await p.content();fs.writeFileSync(path.join(G,'flyer.html'),page);
 await p.pdf({path:path.join(OUT,'Reformbar_Flyer_Gewinnspiel_A5_beidseitig_DRUCK_3mm-Beschnitt.pdf'),width:'154mm',height:'216mm',printBackground:true});
 const v=await br.newPage({deviceScaleFactor:1748/(148/25.4*96)});await v.setContent(page,{waitUntil:'load'});await v.evaluate(()=>document.fonts.ready);
 for(const [id,name] of [['front','Vorderseite'],['back','Rueckseite']]){const y=await v.evaluate(id=>document.getElementById(id).getBoundingClientRect().top+scrollY,id);
  await v.screenshot({path:path.join(OUT,`Reformbar_Flyer_Gewinnspiel_${name}_Vorschau.png`),fullPage:true,clip:{x:3*96/25.4,y:y+3*96/25.4,width:148*96/25.4,height:210*96/25.4}});}
 await br.close();})();
