// SPDX-License-Identifier: MIT
const assert = require('node:assert/strict');
const path = require('node:path');
const {chromium} = require('playwright');

const cases = [
  ['de-AT', 'Weiteren Timer vormerken', 'Übernehmen', 'Niedrig', 'In HA vorgemerkt'],
  ['en-US', 'Add another timer', 'Apply', 'Low', 'Scheduled in HA'],
  ['fr-FR', 'Ajouter une programmation', 'Appliquer', 'Bas', 'Programmée dans HA'],
  ['es-ES', 'Añadir otro temporizador', 'Aplicar', 'Bajo', 'Programado en HA'],
  ['it-IT', 'Aggiungi un altro timer', 'Applica', 'Basso', 'Programmato in HA'],
  ['pt-BR', 'Adicionar outro temporizador', 'Aplicar', 'Baixo', 'Programado no HA'],
  ['nl-NL', 'Add another timer', 'Apply', 'Low', 'Scheduled in HA']
];

async function run() {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage({locale: 'de-DE', timezoneId: 'America/New_York'});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setContent('<main></main>');
    await page.addScriptTag({path: path.join(__dirname, '../dist/truma-inet-dashboard.js')});
    for (const [language, add, apply, low, armed] of cases) {
      const result = await page.evaluate(async language => {
        const main = document.querySelector('main');
        main.replaceChildren();
        const calls = [];
        window.loadCardHelpers = async () => ({createCardElement: () => document.createElement('div')});
        const card = (tag, config) => {
          const element = document.createElement(tag);
          element.setConfig(config);
          main.append(element);
          return element;
        };
        const timer = card('camper-inet-timer-card', {job_entities:['input_text.slot']});
        const water = card('camper-inet-card', {kind:'water', entity:'select.water'});
        const slot = {state:'{}'};
        const states = {
          'input_text.slot':slot, 'input_text.truma_timer_aktuell':{state:''},
          'script.truma_timer_verwalten':{state:'off'}, 'automation.truma_timer_zeitplan':{state:'on'},
          'select.water':{state:'Niedrig',attributes:{options:['Aus','Niedrig','Hoch','Boost']}}
        };
        const hass = {language, states, config:{language:'de', time_zone:'Europe/Berlin'},
          callService: async (...args) => { calls.push(args); }};
        timer.hass = water.hass = {...hass, language:'de'};
        const byId = id => timer.shadowRoot.getElementById(id);
        byId('start').value = '2030-07-14T19:30';
        byId('pick-start').click();
        timer.hass = water.hass = hass;
        const locale = language === 'nl-NL' ? 'en' : language;
        const expectedMonth = new Intl.DateTimeFormat(locale,{month:'long',year:'numeric',timeZone:'UTC'})
          .format(new Date('2030-07-14T12:00Z'));
        const month = byId('month-title').textContent;
        const button = byId('picker-apply').textContent;
        byId('picker-apply').click();
        byId('temperature').value='19';
        byId('fan').value='High';
        byId('water').value='Niedrig';
        byId('daily').checked=true;
        byId('submit').click();
        const request = calls[0][2];
        slot.state = JSON.stringify({id:request.request_id,p:'armed',s:1900000000,t:'19',f:'High',w:'Niedrig',d:true});
        timer.hass = hass;
        const select = water.shadowRoot.querySelector('select');
        const option = select.selectedOptions[0].textContent;
        select.value='Hoch';
        select.dispatchEvent(new Event('change'));
        return {add:byId('add').textContent, button, month, expectedMonth, option,
          status:timer.shadowRoot.querySelector('.badge').textContent,
          start:request.start_at, fan:request.fan, water:request.water, daily:request.daily,
          service:calls[1], callCount:calls.length};
      }, language);
      assert.deepEqual(result, {add, button:apply, month:result.expectedMonth, expectedMonth:result.expectedMonth,
        option:low, status:armed, start:'2030-07-14T19:30', fan:'High', water:'Niedrig', daily:true,
        service:['select','select_option',{entity_id:'select.water',option:'Hoch'}],callCount:2}, language);
    }
    assert.deepEqual(errors, []);
    console.log('PASS language switching, calendar, timer submission, status and water controls for all six languages and fallback');
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
