// SPDX-License-Identifier: MIT
const assert = require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setContent('<main></main>');
  await page.addScriptTag({path:process.argv[2] || require('node:path').join(__dirname,'../dist/truma-inet-dashboard.js')});
  const result=await page.evaluate(()=>{
   const c=document.createElement('camper-inet-fault-card'); c.setConfig({}); document.body.append(c);
   const item={source:'heater',device:'Heizung',code:'Leider gibt es die Warnung 17H: Beispieltext',severity:'warning',occurred:'2026-01-01T12:00:00Z'};
   const render=(lang,active,history,connected=true,read='ok')=>{
    c.hass={language:lang,states:{'binary_sensor.truma_inet_verbindung':{state:connected?'on':'off'},'sensor.truma_inet_meldungen':{state:active.length?'Meldung vorhanden':'Keine gemeldete Störung',attributes:{fresh:connected,active,history,sources:{heater:{status:read}}}}},config:{}};
    return c.shadowRoot.getElementById('active').textContent;
   };
   return ['de','en','fr','es','it','pt-BR','ja'].map(lang=>({
    lang,active:render(lang,[item],[]),
    cleared:render(lang,[],[{...item,change:'resolved',at:item.occurred}]),
    offline:render(lang,[],[{...item,change:'resolved'}],false),
    readFailed:render(lang,[],[{...item,change:'resolved'}],true,'unavailable'),
    unknown:render(lang,[{...item,code:'W999H'}],[]),
    device:render(lang,[{...item,source:'ac1',code:'W17H'}],[]),
   }));
  });
  const terms=['Wassertemperatur zu hoch','Water temperature too high','Température de l’eau trop élevée','Temperatura del agua demasiado alta','Temperatura dell’acqua troppo alta','Temperatura da água demasiado elevada','Water temperature too high'];
  result.forEach((r,i)=>{for(const key of ['active','cleared'])assert.ok(r[key].includes('W17H · '+terms[i]),r[key]);assert.equal(r.offline,'');assert.equal(r.readFailed,'');assert.ok(r.unknown.includes('W999H'));assert.ok(!r.device.includes(terms[i]));});
  assert.deepEqual(errors,[]);console.log('PASS six languages, regional and English fallback, active/cleared/offline/failed/unknown/wrong device');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
