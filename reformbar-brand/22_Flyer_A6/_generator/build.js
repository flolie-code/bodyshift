// Reformbar Flyer A6 (105 x 148 mm, 3 mm Beschnitt): Eröffnung + Angebote (Fokus) + Weihnachtsgeschenke + Gewinnspiel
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
const URL_WEB='https://reformbar.at/buchen/?utm_source=flyer&utm_medium=a6', URL_GW='https://reformbar.at/gewinnspiel/?utm_source=flyer&utm_medium=a6';
const s1=58/8368,X0=8,CAP1=9,cap1=1000*s1,rt1=CAP1+cap1+.32*cap1;
const claim=w=>`<svg viewBox="6 6 62 26" style="width:${w}mm;display:block;overflow:visible"><image href="${b64('alles_ist_kontur.png','image/png')}" x="6" y="6" width="64" height="12"/><g transform="translate(${X0-523*s1} ${rt1-733.5*s1}) scale(${s1})">${logo}</g></svg>`;
const plain=w=>`<svg viewBox="523 523 8368 1609" style="width:${w}mm;display:block">${logo}</svg>`;
const BL='#1A2DB8',CR='#FAF7F1',TX='#3d3a35',SOFT='#4B59C4',LINE='#D6D8EE';
const css=`${FONTS}
@page{size:111mm 154mm;margin:0}*{margin:0;padding:0;box-sizing:border-box}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:111mm;height:154mm;position:relative;overflow:hidden;background:${CR};color:${BL};font-family:Inter,sans-serif;page-break-after:always}
.abs{position:absolute}.tr{text-box:trim-both cap alphabetic}
.ey{font-family:Montserrat;font-weight:700;font-size:5.2pt;letter-spacing:.26em}
.h1{font-family:Montserrat;font-weight:800;letter-spacing:-.04em;line-height:1}
.stack{position:absolute;left:10mm;right:10mm;display:flex;flex-direction:column}
.logo{position:absolute;left:8mm;top:8mm;background:rgba(250,247,241,.68);border-radius:2.4mm;padding:2.6mm 3.2mm}
.qrp{position:absolute;right:8mm;top:8mm;width:20mm;display:flex;flex-direction:column;align-items:center;background:rgba(250,247,241,.68);border-radius:2.4mm;padding:1.8mm 1.6mm 2.2mm}
.qrp .q{width:16.8mm}.qrp .l{font-family:Montserrat;font-weight:800;font-size:3.7pt;letter-spacing:.06em;margin-top:1.7mm;text-align:center;white-space:nowrap}
/* Vorderseite */
.fimg{position:absolute;left:0;top:0;width:111mm}
.pill{display:flex;align-items:center;justify-content:center;gap:4mm;border:.45mm solid ${BL};border-radius:5mm;height:7.6mm;font-family:Montserrat;font-weight:800;font-size:7.6pt;white-space:nowrap}
.pill i{width:.8mm;height:.8mm;border-radius:50%;background:#AEB6F0;display:inline-block}
.adr{text-align:center;font-family:Montserrat;font-weight:600;font-size:6.6pt;margin-top:2.8mm}
.oh{display:flex;align-items:center;gap:3mm;margin-bottom:3.6mm}.oh:after{content:"";flex:1;height:.25mm;background:${LINE}}
.offers{display:grid;grid-template-columns:1fr 1fr;gap:3.4mm 5mm}
.of{display:grid;grid-template-columns:4.6mm 1fr;gap:1.4mm;align-items:baseline}
.of .n{font-family:Montserrat;font-weight:800;font-size:5.4pt;color:${SOFT}}
.of b{font-family:Montserrat;font-weight:800;font-size:7.6pt;letter-spacing:-.01em;display:block;white-space:nowrap}
.of span{font-size:5.6pt;line-height:2.9mm;color:${TX};display:block;margin-top:1.2mm}
.of.w{grid-column:1/3}
/* Rückseite */
.xmas{display:grid;grid-template-columns:1fr 40mm;border-radius:3.4mm;overflow:hidden;background:#fff;height:44mm}
.xmas .tx{padding:4.4mm 3.8mm 4.4mm 4.6mm;display:flex;flex-direction:column;justify-content:center;gap:2.6mm}
.xmas .e{font-family:Montserrat;font-weight:700;font-size:4.6pt;letter-spacing:.18em;color:${SOFT}}
.xmas .k{font-family:Montserrat;font-weight:800;font-size:11pt;letter-spacing:-.02em;line-height:1.12}
.xmas .s{font-size:6pt;line-height:3.2mm;color:${TX}}
.xmas img{width:40mm;height:44mm;object-fit:cover;object-position:35% 55%;display:block}
.gw{display:grid;grid-template-columns:1fr 13mm;gap:3.6mm;align-items:center;border:.3mm solid ${LINE};border-radius:3mm;padding:2.8mm 3mm 2.8mm 4mm}
.gw .e{font-family:Montserrat;font-weight:700;font-size:4.4pt;letter-spacing:.2em;color:${SOFT}}
.gw .k{font-family:Montserrat;font-weight:800;font-size:7.4pt;letter-spacing:-.01em;margin-top:2mm}
.gw .s{font-size:5.4pt;color:${TX};margin-top:1.8mm}
.cta{display:flex;align-items:baseline;justify-content:space-between}
.cta .k{font-family:Montserrat;font-weight:800;font-size:10.4pt;letter-spacing:-.02em;line-height:1.18}
.foot{display:grid;grid-template-columns:1fr 1fr 15mm;gap:3.4mm;align-items:end;border-top:.25mm solid ${LINE};padding-top:3.6mm}
.f0{font-family:Montserrat;font-weight:700;font-size:4.2pt;letter-spacing:.2em;color:${SOFT};margin-bottom:1.8mm}
.f1{font-family:Montserrat;font-weight:800;font-size:7.2pt}.f2{font-size:5.6pt;color:${TX};margin-top:1.6mm}
.fqr{display:flex;flex-direction:column;align-items:center}
.fqr .q{width:15mm}.fqr .l{font-family:Montserrat;font-weight:800;font-size:3.8pt;letter-spacing:.1em;margin-top:1.5mm;white-space:nowrap}
.fn{font-size:4.2pt;color:#8a857c;margin-top:2.6mm}
`;
const O=(n,t,d,c='')=>`<div class="of ${c}"><span class="n tr">${n}</span><div><b class="tr">${t}</b><span>${d}</span></div></div>`;
const front=`<div class="page" id="front"><img class="fimg" id="fimg" src="${b64('front_img.png','image/png')}">
 <div class="logo">${plain(30)}</div>
 <div class="qrp"><div class="q">${qrSvg(URL_WEB,BL)}</div><div class="l tr">ANGEBOT WÄHLEN</div></div>
 <div class="stack" id="fs" style="bottom:9mm;gap:5mm">
  <div><div class="ey tr">WIR LADEN DICH EIN</div><div class="h1 tr" style="font-size:10.2mm;margin-top:3.8mm">NEUERÖFFNUNG</div><div class="h1 tr" style="font-size:5.6mm;margin-top:2.8mm;letter-spacing:-.02em">IN FELDBACH</div></div>
  <div><div class="pill tr">FREITAG<i></i>15. JÄNNER 2027<i></i>18 UHR</div><div class="adr tr">Ungarstraße 4 · 8330 Feldbach</div></div>
  <div><div class="oh"><span class="ey tr" style="font-size:4.6pt">UNSERE ANGEBOTE</span></div>
  <div class="offers">
   ${O('01','Reformer Pilates','Ganzkörpertraining in kleinen Gruppen.')}
   ${O('02','Matten-Pilates','Starke Mitte, bessere Haltung.')}
   ${O('03','Bodyforming','Formen &amp; Abnehmen mit Technologie.')}
   ${O('04','Beckenbodentraining','28 Minuten entspannt im Sitzen.')}
   ${O('05','Yoga','Beweglichkeit, Atem &amp; Ruhe.')}
   ${O('06','Gruppenkurse &amp; 1:1','Auch für Feiern &amp; Events buchbar.')}
  </div></div>
 </div>
</div>`;
const back=`<div class="page" id="back">
 <div class="abs" style="left:10mm;top:11mm">${claim(40)}</div>
 <div class="abs" style="right:10mm;top:12.6mm;text-align:right"><div class="ey tr" style="font-size:4.6pt">ERÖFFNUNG</div><div class="h1 tr" style="font-size:4.4mm;margin-top:2.4mm;letter-spacing:-.02em">15.01.2027</div><div class="ey tr" style="font-size:4.6pt;margin-top:2.4mm">18 UHR</div></div>
 <div class="stack" style="top:31mm;bottom:8mm;justify-content:space-between">
  <div class="xmas"><div class="tx"><div class="e tr">WEIHNACHTEN · BIS 24.12.</div><div class="k">Schenk<br>Bewegung.</div><div class="s">Gutscheine &amp; Geschenkboxen – ganz nach Wunsch. Im Studio oder auf reformbar.at</div></div><img src="${b64('gift.jpg','image/jpeg')}"></div>
  <div class="cta"><div class="k">Sichere dir dein<br>erstes Training!</div><div style="text-align:right"><div class="ey tr" style="font-size:4.4pt;color:${SOFT}">ANRUF &amp; WHATSAPP</div><div class="h1 tr" style="font-size:4.6mm;margin-top:2.4mm;letter-spacing:-.01em">0676 6784 373</div></div></div>
  <div class="gw"><div><div class="e tr">GEWINNSPIEL ZUR ERÖFFNUNG</div><div class="k tr">10er-Block Reformer Pilates &amp; 10er-Block Bodyforming gewinnen</div><div class="s tr">+ viele weitere Preise. QR scannen &amp; bis 15.01. mitmachen.</div></div><div>${qrSvg(URL_GW,BL)}</div></div>
  <div><div class="foot"><div><div class="f0 tr">KONTAKT</div><div class="f1 tr">studio@reformbar.at</div><div class="f2 tr">@reformbar_studio</div></div><div><div class="f0 tr">STUDIO</div><div class="f1 tr">Ungarstraße 4</div><div class="f2 tr">8330 Feldbach</div></div><div class="fqr"><div class="q">${qrSvg(URL_WEB,BL)}</div><div class="l tr">BUCHEN</div></div></div>
   <div class="fn tr">Gewinnspiel ohne Kaufverpflichtung. Teilnahmebedingungen auf reformbar.at/gewinnspiel. Medieninhaber: Body Shift FLB GmbH, Ungarstraße 4, 8330 Feldbach.</div></div>
 </div>
</div>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${front}${back}</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage();
 await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 console.log('fs-top-mm',await p.evaluate(()=>{const fh=document.getElementById('fs').getBoundingClientRect(),pg=document.getElementById('front').getBoundingClientRect();return (fh.top-pg.top)*25.4/96;}));
 const page=await p.content();fs.writeFileSync(path.join(G,'flyer.html'),page);
 await p.pdf({path:path.join(OUT,'Reformbar_Flyer_A6_beidseitig_DRUCK_3mm-Beschnitt.pdf'),width:'111mm',height:'154mm',printBackground:true});
 const v=await br.newPage({deviceScaleFactor:1240/(105/25.4*96)});await v.setContent(page,{waitUntil:'load'});await v.evaluate(()=>document.fonts.ready);
 for(const [id,name] of [['front','Vorderseite'],['back','Rueckseite']]){const y=await v.evaluate(id=>document.getElementById(id).getBoundingClientRect().top+scrollY,id);
  await v.screenshot({path:path.join(OUT,`Reformbar_Flyer_A6_${name}_Vorschau.png`),fullPage:true,clip:{x:3*96/25.4,y:y+3*96/25.4,width:105*96/25.4,height:148*96/25.4}});}
 await br.close();})();
