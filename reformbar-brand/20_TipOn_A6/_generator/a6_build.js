// Reformbar Tip-on-Card A6 (Kleine Zeitung, 19.12.): vorne Eröffnung + Angebote + −25 %, hinten Gewinnspiel, Geschenke, Kontakt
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
const URL_WEB='https://reformbar.at/buchen/?utm_source=kleinezeitung&utm_medium=tipon', URL_GW='https://reformbar.at/gewinnspiel/?utm_source=kleinezeitung&utm_medium=tipon';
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
.pill i,.ol i{width:.8mm;height:.8mm;border-radius:50%;background:#AEB6F0;display:inline-block}
.ol{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2.4mm 2.6mm;font-family:Montserrat;font-weight:700;font-size:6.8pt;white-space:nowrap;border-top:.25mm solid ${LINE};padding-top:3.6mm}
.badge{position:absolute;right:8mm;width:27mm;height:27mm;border-radius:50%;background:#fff;border:.7mm solid ${BL};transform:rotate(-8deg);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:3}
.badge .p{font-family:Montserrat;font-weight:800;font-size:19pt;letter-spacing:-.04em;line-height:1}
.badge .t{font-family:Montserrat;font-weight:800;font-size:5pt;letter-spacing:.08em;line-height:1.35;margin-top:2mm}
.badge .u{font-size:4pt;color:${TX};margin-top:1mm;line-height:1.3}
/* Rückseite */
.card{background:#fff;border-radius:3.4mm}
.gw{display:grid;grid-template-columns:1fr 14mm;gap:4mm;align-items:center;padding:3.4mm 3.6mm 3.4mm 4.6mm}
.e{font-family:Montserrat;font-weight:700;font-size:4.6pt;letter-spacing:.2em;color:${SOFT}}
.k{font-family:Montserrat;font-weight:800;font-size:10.6pt;letter-spacing:-.02em;line-height:1.16;margin-top:2.4mm}
.s{font-size:5.8pt;line-height:3.1mm;color:${TX};margin-top:2mm}
.xmas{display:grid;grid-template-columns:1fr 40mm;overflow:hidden;height:44mm}
.xmas .tx{padding:4mm 3.6mm 4mm 4.6mm;display:flex;flex-direction:column;justify-content:center}
.xmas img{width:40mm;height:44mm;object-fit:cover;object-position:35% 55%;display:block}
.ph{display:flex;align-items:baseline;justify-content:space-between;border-top:.25mm solid ${LINE};padding-top:3.6mm}
.foot{display:grid;grid-template-columns:1fr 1.4fr 15mm;gap:3mm;margin-top:3.6mm;align-items:end}
.fq{display:flex;flex-direction:column;align-items:center}.fq .q{width:15mm}.fq .l{font-family:Montserrat;font-weight:800;font-size:3.8pt;letter-spacing:.08em;margin-top:1.5mm;white-space:nowrap}
.f0{font-family:Montserrat;font-weight:700;font-size:4.2pt;letter-spacing:.2em;color:${SOFT};margin-bottom:1.8mm}
.f1{font-family:Montserrat;font-weight:800;font-size:6.6pt}.f2{font-size:5.4pt;color:${TX};margin-top:1.6mm}
.fn{font-size:4pt;line-height:1.4;color:#8a857c;margin-top:2.8mm}
`;
const front=`<div class="page" id="front"><img class="fimg" id="fimg" src="${b64('front_img.png','image/png')}">
 <div class="logo">${plain(30)}</div>
 <div class="qrp"><div class="q">${qrSvg(URL_WEB,BL)}</div><div class="l tr">JETZT BUCHEN</div></div>
 <div class="badge" id="badge"><div class="p tr">−25%</div><div class="t">AUF ALLE<br>PROBEEINHEITEN</div></div>
 <div class="stack" id="fs" style="bottom:9mm;gap:5mm">
  <div><div class="h1 tr" style="font-size:10.2mm">NEUERÖFFNUNG</div><div class="h1 tr" style="font-size:5.6mm;margin-top:2.8mm;letter-spacing:-.02em">IN FELDBACH</div></div>
  <div class="pill tr">FREITAG<i></i>15. JÄNNER 2027<i></i>18 UHR</div>
  <div class="ol"><span class="tr">Reformer Pilates</span><i></i><span class="tr">Matten-Pilates</span><i></i><span class="tr">Bodyforming</span><i></i><span class="tr">Beckenbodentraining</span><i></i><span class="tr">Yoga</span><i></i><span class="tr">Gruppenkurse &amp; 1:1</span></div>
 </div>
</div>`;
const back=`<div class="page" id="back">
 <div class="abs" style="left:10mm;top:11mm">${claim(40)}</div>
 <div class="abs" style="right:10mm;top:12.6mm;text-align:right"><div class="ey tr" style="font-size:4.6pt">ERÖFFNUNG</div><div class="h1 tr" style="font-size:4.4mm;margin-top:2.4mm;letter-spacing:-.02em">15.01.2027</div><div class="ey tr" style="font-size:4.6pt;margin-top:2.4mm">18 UHR</div></div>
 <div class="stack" style="top:30mm;bottom:8mm;justify-content:space-between">
  <div class="card gw"><div><div class="e tr">GEWINNSPIEL ZUR ERÖFFNUNG</div><div class="k" style="font-size:8.6pt">10er-Blöcke Reformer Pilates &amp; Bodyforming gewinnen</div><div class="s">+ viele weitere Preise · mitmachen bis 15.01.</div></div><div>${qrSvg(URL_GW,BL)}</div></div>
  <div class="card xmas"><div class="tx"><div class="e tr">GUTSCHEINE &amp; GESCHENKE</div><div class="k">Schenk<br>Bewegung.</div><div class="s">Gutscheine &amp; individuell zusammengestellte Geschenkboxen – im Studio erhältlich.</div></div><img src="${b64('gift2.jpg','image/jpeg')}"></div>
  <div><div class="ph"><div class="ey tr" style="font-size:4.6pt;color:${SOFT}">ANRUF &amp; WHATSAPP</div><div class="h1 tr" style="font-size:5mm;letter-spacing:-.01em">0676 6784 373</div></div>
   <div class="foot"><div><div class="f0 tr">STUDIO</div><div class="f1 tr">Ungarstraße 4</div><div class="f2 tr">8330 Feldbach</div></div><div><div class="f0 tr">KONTAKT</div><div class="f1 tr">studio@reformbar.at</div><div class="f2 tr">@reformbar_studio</div></div><div class="fq"><div class="q">${qrSvg(URL_WEB,BL)}</div><div class="l tr">REFORMBAR.AT</div></div></div>
   <div class="fn">−25 % auf den regulären Preis aller Probeeinheiten bei Abgabe dieser Karte im Studio, gültig bis 28.02.2027, nicht mit anderen Aktionen kombinierbar, keine Barablöse. Gewinnspiel ohne Kaufverpflichtung, Bedingungen auf reformbar.at/gewinnspiel. Medieninhaber: Body Shift FLB GmbH, Ungarstraße 4, 8330 Feldbach.</div></div>
 </div>
</div>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${front}${back}</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage();
 await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 console.log('fs-top-mm',await p.evaluate(()=>{const mm=v=>v*96/25.4;const fh=document.getElementById('fs').getBoundingClientRect(),pg=document.getElementById('front').getBoundingClientRect();
  const b=document.getElementById('badge');b.style.top=(fh.top-pg.top-b.getBoundingClientRect().height+mm(1))+'px';return (fh.top-pg.top)*25.4/96;}));
 const page=await p.content();fs.writeFileSync(path.join(G,'a6.html'),page);
 await p.pdf({path:path.join(OUT,'Reformbar_TipOn-Card_A6_beidseitig_DRUCK_3mm-Beschnitt.pdf'),width:'111mm',height:'154mm',printBackground:true});
 const v=await br.newPage({deviceScaleFactor:1240/(105/25.4*96)});await v.setContent(page,{waitUntil:'load'});await v.evaluate(()=>document.fonts.ready);
 for(const [id,name] of [['front','Vorderseite'],['back','Rueckseite']]){const y=await v.evaluate(id=>document.getElementById(id).getBoundingClientRect().top+scrollY,id);
  await v.screenshot({path:path.join(OUT,`Reformbar_TipOn-Card_${name}_Vorschau.png`),fullPage:true,clip:{x:3*96/25.4,y:y+3*96/25.4,width:105*96/25.4,height:148*96/25.4}});}
 await br.close();})();
