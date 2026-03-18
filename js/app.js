document.addEventListener('DOMContentLoaded', () => {
  renderCatGrid();
  renderCalcCategorie();
  renderBonus('tutti');
  renderBonusFilters();
  renderCuriosity();
  renderNews();
  setupTabs();
  setupNav();
});

// ─── CATEGORIE ───────────────────────────────────────────────

function renderCatGrid() {
  const grid = document.getElementById('catGrid');
  const labelStati = { aggiornato: 'Aggiornato', 'in-arrivo': 'In arrivo', trattativa: 'In trattativa' };
  grid.innerHTML = Object.entries(SITE_DATA.categorie).map(([id, cat]) => `
    <div class="cat-card" id="cc-${id}" onclick="selectCat('${id}')">
      <span class="cat-badge ${cat.stato}">${labelStati[cat.stato]}</span>
      <h3>${cat.nome}</h3>
      <p>${cat.ccnl}</p>
    </div>
  `).join('');
}

let activeCat = null;

function selectCat(id) {
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
  document.getElementById('cc-' + id).classList.add('active');
  activeCat = id;
  const cat = SITE_DATA.categorie[id];
  document.getElementById('panelTitle').textContent = cat.nome + ' — tutto quello che devi sapere';
  renderTabAumenti(cat);
  renderTabPensione(cat);
  renderTabBonusCat(cat);
  document.getElementById('catPanel').style.display = 'block';
  document.getElementById('catPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  switchTab('aumenti');
  const calcCat = document.getElementById('calcCategoria');
  calcCat.value = id;
  aggiornaLivelli();
}

function renderTabAumenti(cat) {
  const noteHtml = cat.note ? `<div class="panel-note">${cat.note}</div>` : '';
  document.getElementById('tabAumenti').innerHTML = `
    <div class="aumenti-grid">
      ${cat.aumenti.map(a => `
        <div class="aumento-card">
          <div class="ac-label">${a.label}</div>
          <div class="ac-val ${a.tipo}">${a.valore}</div>
        </div>
      `).join('')}
    </div>
    ${noteHtml}
    <p style="font-size:13px;color:var(--text-muted);margin-top:12px">Importi mensili netti stimati. Usa il calcolatore qui sotto per il calcolo preciso sul tuo stipendio.</p>
  `;
}

function renderTabPensione(cat) {
  const f = cat.fondo;
  document.getElementById('tabPensione').innerHTML = `
    <div class="fund-rec">
      <div class="fund-rec-header">
        <h4>${f.nome}</h4>
        <span class="fund-badge">Consigliato</span>
      </div>
      <div class="fund-tipo">${f.tipo}</div>
      <p class="fund-perche">${f.perche}</p>
    </div>
    <div class="fund-alt">
      <div class="fund-alt-label">Alternativa</div>
      <p>${f.alternativa}</p>
    </div>
    <div class="guide-title">Cosa ti serve per aprirlo</div>
    <div class="docs-list">
      ${f.documenti.map(d => `<span class="doc-tag">${d}</span>`).join('')}
    </div>
    <div class="guide-title">Come aprirlo — 5 passi</div>
    <ol class="steps-list">
      ${f.passi.map(p => `<li>${p}</li>`).join('')}
    </ol>
    <a class="link-ext" href="${f.link}" target="_blank" rel="noopener">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
      Vai su ${f.nome} — maggiori info e adesione
    </a>
  `;
}

function renderTabBonusCat(cat) {
  document.getElementById('tabBonuscat').innerHTML = `
    <ul class="bonus-cat-list">
      ${cat.bonusCat.map(b => `
        <li>
          <strong>${b.nome}</strong>
          <p>${b.desc}</p>
        </li>
      `).join('')}
    </ul>
  `;
}

function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.getElementById('panelClose').addEventListener('click', () => {
    document.getElementById('catPanel').style.display = 'none';
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
  });
}

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.getElementById('tabAumenti').style.display = tab === 'aumenti' ? 'block' : 'none';
  document.getElementById('tabPensione').style.display = tab === 'pensione' ? 'block' : 'none';
  document.getElementById('tabBonuscat').style.display = tab === 'bonuscat' ? 'block' : 'none';
}

// ─── CALCOLATORE CON SCAGLIONI IRPEF REALI 2025 ──────────────

function renderCalcCategorie() {
  const sel = document.getElementById('calcCategoria');
  sel.innerHTML = Object.entries(SITE_DATA.categorie).map(([id, cat]) =>
    `<option value="${id}">${cat.nome}</option>`
  ).join('');
  aggiornaLivelli();
}

function aggiornaLivelli() {
  const id = document.getElementById('calcCategoria').value;
  const cat = SITE_DATA.categorie[id];
  const sel = document.getElementById('calcLivello');
  sel.innerHTML = cat.calcolatore.livelli.map((l, i) =>
    `<option value="${l.perc}" ${i === Math.floor(cat.calcolatore.livelli.length / 2) ? 'selected' : ''}>${l.nome}</option>`
  ).join('');
  calcola();
}

// Calcola l'IRPEF lorda su un reddito con gli scaglioni 2025
function calcolaIRPEF(reddito) {
  // Scaglioni IRPEF 2025 (dopo riforma)
  // 0–28.000: 23%
  // 28.001–50.000: 35%
  // oltre 50.000: 43%
  let irpef = 0;
  if (reddito <= 0) return 0;
  if (reddito <= 28000) {
    irpef = reddito * 0.23;
  } else if (reddito <= 50000) {
    irpef = 28000 * 0.23 + (reddito - 28000) * 0.35;
  } else {
    irpef = 28000 * 0.23 + 22000 * 0.35 + (reddito - 50000) * 0.43;
  }
  return irpef;
}

// Detrazione da lavoro dipendente 2025
function calcolaDetrazione(reddito) {
  if (reddito <= 0) return 0;
  if (reddito <= 15000) {
    return Math.max(690, 1955 - (1955 - 690) * reddito / 15000);
  } else if (reddito <= 28000) {
    return 1910 + (28000 - reddito) / 13000 * 45;
  } else if (reddito <= 50000) {
    return 1910 * (50000 - reddito) / 22000;
  }
  return 0;
}

// Contributi INPS lavoratore dipendente standard (9,19%)
const ALIQ_CONTRIBUTI = 0.0919;

// Calcola il netto annuo a partire dal lordo
function calcolaNetto(lordo) {
  const imponibile = lordo * (1 - ALIQ_CONTRIBUTI);
  const irpef = calcolaIRPEF(imponibile);
  const detrazione = calcolaDetrazione(imponibile);
  const irpefNetta = Math.max(0, irpef - detrazione);
  return Math.round(lordo - lordo * ALIQ_CONTRIBUTI - irpefNetta);
}

function calcola() {
  const lordo = parseFloat(document.getElementById('calcLordo').value) || 0;
  const perc = parseFloat(document.getElementById('calcLivello').value) || 0;
  const anno = parseFloat(document.getElementById('calcAnno').value) || 1;

  if (lordo < 1000) {
    document.getElementById('calcRisultato').textContent = '—';
    document.getElementById('calcMensile').textContent = 'Inserisci un lordo valido';
    document.getElementById('calcAlerts').innerHTML = '';
    document.getElementById('calcBreakdown').innerHTML = '';
    return;
  }

  const aumentoLordo = lordo * perc * anno;
  const lordoNuovo = lordo + aumentoLordo;

  // Netto attuale e futuro con calcolo reale a scaglioni
  const nettoAttuale = calcolaNetto(lordo);
  const nettoNuovo = calcolaNetto(lordoNuovo);
  const deltaNettoAnnuo = nettoNuovo - nettoAttuale;
  const deltaMensile = Math.round(deltaNettoAnnuo / 13);

  const contributiExtra = Math.round(aumentoLordo * ALIQ_CONTRIBUTI);
  const imponibileAttuale = lordo * (1 - ALIQ_CONTRIBUTI);
  const imponibileNuovo = lordoNuovo * (1 - ALIQ_CONTRIBUTI);
  const irpefAttuale = Math.max(0, calcolaIRPEF(imponibileAttuale) - calcolaDetrazione(imponibileAttuale));
  const irpefNuova = Math.max(0, calcolaIRPEF(imponibileNuovo) - calcolaDetrazione(imponibileNuovo));
  const irpefExtra = Math.round(irpefNuova - irpefAttuale);
  const aumentoLordoArrotondato = Math.round(aumentoLordo);
  const aliquotaMarginale = aumentoLordo > 0 ? Math.round((1 - deltaNettoAnnuo / aumentoLordo) * 100) : 0;

  document.getElementById('calcRisultato').textContent = '+ €' + Math.abs(deltaNettoAnnuo).toLocaleString('it-IT');
  document.getElementById('calcMensile').textContent = 'Pari a +€' + Math.abs(deltaMensile) + ' al mese (su 13 mensilità)';

  // Scomposizione voci dell'aumento lordo da data.js
  const catId = document.getElementById('calcCategoria').value;
  const catData = SITE_DATA.categorie[catId];
  const voci = catData.scomposizione || [{ label: 'Aumento tabellare CCNL', perc: 100 }];
  const righeVoci = voci.map(v => {
    const importoVoce = Math.round(aumentoLordoArrotondato * v.perc / 100);
    return `<div class="br-row">
      <span class="br-label">${v.label} (${v.perc}%)</span>
      <span class="br-val">+ €${importoVoce.toLocaleString('it-IT')}/anno</span>
    </div>`;
  }).join('');

  document.getElementById('calcBreakdown').innerHTML = `
    <div class="breakdown-title">Da dove viene ogni euro dell'aumento</div>
    <div class="breakdown-rows">
      <div class="br-row" style="background:var(--gray-100);font-weight:500">
        <span class="br-label">Totale aumento lordo contrattuale</span>
        <span class="br-val">+ €${aumentoLordoArrotondato.toLocaleString('it-IT')}/anno</span>
      </div>
      ${righeVoci}
      <div class="br-row br-minus">
        <span class="br-label">Contributi INPS a tuo carico (9,19%)</span>
        <span class="br-val red">− €${contributiExtra.toLocaleString('it-IT')}/anno</span>
      </div>
      <div class="br-row br-minus">
        <span class="br-label">IRPEF aggiuntiva — ${getScaglione(imponibileNuovo)}</span>
        <span class="br-val red">− €${irpefExtra.toLocaleString('it-IT')}/anno</span>
      </div>
      <div class="br-row br-total">
        <span class="br-label">Aumento netto in busta paga</span>
        <span class="br-val green">= €${Math.abs(deltaNettoAnnuo).toLocaleString('it-IT')}/anno (+€${Math.abs(deltaMensile)}/mese)</span>
      </div>
      <div class="br-note">Su ogni €100 di aumento lordo ne ricevi €${Math.round(deltaNettoAnnuo / aumentoLordo * 100)} in busta paga. Il resto va in tasse e contributi (aliquota marginale effettiva: ${aliquotaMarginale}%).</div>
    </div>
  `;

  // Alert personalizzati
  const alerts = [];

  if (lordo <= 28000 && lordoNuovo > 28000) {
    alerts.push({ tipo: 'warn', testo: 'Attenzione: con questo aumento superi i €28.000 lordi. Passi dal 23% al 35% di IRPEF sulla parte eccedente. Valuta di aumentare i versamenti al fondo pensione per rientrare nello scaglione inferiore.' });
  } else if (lordo <= 50000 && lordoNuovo > 50000) {
    alerts.push({ tipo: 'warn', testo: 'Attenzione: superi i €50.000 lordi. Sulla parte eccedente paghi il 43% di IRPEF. Il fondo pensione può ridurre significativamente il carico fiscale.' });
  } else if (imponibileNuovo <= 28000) {
    alerts.push({ tipo: 'good', testo: 'Sei nel primo scaglione IRPEF (23%). Ottima fascia: paghi meno tasse proporzionalmente rispetto ai redditi più alti.' });
  } else {
    alerts.push({ tipo: 'info', testo: `Sei nel ${getScaglione(imponibileNuovo)} di IRPEF. Versare al fondo pensione riduce il reddito imponibile e può abbassare le tasse.` });
  }

  if (lordo < 15000 && lordoNuovo >= 8500) {
    alerts.push({ tipo: 'info', testo: 'Con questo reddito potresti avere diritto al bonus 100€/mese in busta paga. Verifica i requisiti su INPS.' });
  }

  if (lordoNuovo > 28000 && lordoNuovo < 30000) {
    alerts.push({ tipo: 'warn', testo: 'Superando €28.000 lordi potresti perdere il bonus 100€/mese (ex bonus Renzi). Fai il conto: conviene davvero?' });
  }

  document.getElementById('calcAlerts').innerHTML = alerts.map(a =>
    `<div class="alert alert-${a.tipo}">${a.testo}</div>`
  ).join('');
}

function getScaglione(imponibile) {
  if (imponibile <= 28000) return 'primo scaglione (23%)';
  if (imponibile <= 50000) return 'secondo scaglione (35%)';
  return 'terzo scaglione (43%)';
}

// ─── BONUS ───────────────────────────────────────────────────

let bonusFiltroAttivo = 'tutti';

function renderBonusFilters() {
  const categorie = ['tutti', ...new Set(SITE_DATA.bonusGenerali.map(b => b.categoria))];
  const label = { tutti: 'Tutti', lavoro: 'Lavoro', famiglia: 'Famiglia', studenti: 'Studenti', casa: 'Casa', previdenza: 'Previdenza', salute: 'Salute' };
  document.getElementById('bonusFilters').innerHTML = categorie.map(c =>
    `<button class="filter-btn ${c === 'tutti' ? 'active' : ''}" onclick="renderBonus('${c}', this)">${label[c] || c}</button>`
  ).join('');
}

function renderBonus(filtro, btn) {
  bonusFiltroAttivo = filtro;
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const items = filtro === 'tutti' ? SITE_DATA.bonusGenerali : SITE_DATA.bonusGenerali.filter(b => b.categoria === filtro);
  document.getElementById('bonusGrid').innerHTML = items.map(b => `
    <div class="bonus-card">
      <span class="bonus-cat-tag tag-${b.categoria}">${b.categoria.charAt(0).toUpperCase() + b.categoria.slice(1)}</span>
      <h3>${b.nome}</h3>
      <p>${b.desc}</p>
      <div class="bonus-footer">
        <span class="bonus-amount">${b.importo}</span>
        <a class="bonus-link" href="${b.link}" target="_blank" rel="noopener">Maggiori info →</a>
      </div>
    </div>
  `).join('');
}

// ─── CURIOSITÀ ───────────────────────────────────────────────

function renderCuriosity() {
  document.getElementById('curiosityList').innerHTML = SITE_DATA.curiosita.map(c => `
    <div class="curiosity-item">
      <div class="curiosity-dot"></div>
      <div>
        <h3>${c.titolo}</h3>
        <p>${c.testo}</p>
      </div>
    </div>
  `).join('');
}

// ─── NOTIZIE ─────────────────────────────────────────────────

function renderNews() {
  const tagClass = { fisco: 'tag-fisco', bonus: 'tag-bonus', contratti: 'tag-contratti', previdenza: 'tag-previdenza2' };
  document.getElementById('newsList').innerHTML = SITE_DATA.notizie.map(n => `
    <div class="news-item">
      <div style="flex:1">
        <span class="news-cat-tag ${tagClass[n.categoria] || 'tag-fisco'}">${n.categoria.charAt(0).toUpperCase() + n.categoria.slice(1)}</span>
        <h3>${n.titolo}</h3>
        <p>${n.sommario}</p>
        <div class="news-meta">${n.data}</div>
      </div>
      <div class="news-impact">
        <div class="news-impact-val" style="color:${n.coloreImpatto}">${n.impatto}</div>
        <div class="news-impact-label">${n.unitaImpatto}</div>
      </div>
    </div>
  `).join('');
}

// ─── NAVIGAZIONE ─────────────────────────────────────────────

function setupNav() {
  document.getElementById('navToggle').addEventListener('click', () => {
    document.querySelector('.main-nav').classList.toggle('open');
  });
}

function iscriviNewsletter() {
  const email = document.getElementById('newsletterEmail').value;
  if (!email || !email.includes('@')) {
    alert('Inserisci un\'email valida.');
    return;
  }
  alert('Grazie! Ti aggiungeremo alla lista. (Funzionalità in arrivo)');
  document.getElementById('newsletterEmail').value = '';
}
