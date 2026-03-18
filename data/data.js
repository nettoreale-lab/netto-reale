// data.js — NettoReale | Aggiornato marzo 2026

const SITE_DATA = {
  categorie: {
    metal: {
      nome: "Metalmeccanici",
      ccnl: "CCNL Federmeccanica-Assistal 2025–2028",
      stato: "aggiornato",
      aumenti: [
        { label: "1° giu 2025 — già in busta paga", valore: "+€27,70/mese (C3)", tipo: "good" },
        { label: "1° giu 2026 — prossimo", valore: "+€53,17/mese (C3)", tipo: "good" },
        { label: "1° giu 2027", valore: "+€59,58/mese (C3)", tipo: "info" },
        { label: "1° giu 2028 — finale", valore: "+€64,87/mese (C3)", tipo: "info" },
        { label: "Totale a regime (2028)", valore: "+€205,32/mese lordi (C3)", tipo: "good" },
        { label: "Flexible benefit dal 2026", valore: "+€250 netti/anno", tipo: "info" }
      ],
      note: "Fonte: CCNL Federmeccanica-Assistal firmato 22 novembre 2025 (+9,64% in 4 anni). Prima rata €27,70 già in busta paga da giugno 2025. Se hai superminimi assorbibili il datore può ridurli — verifica con il sindacato. Flexible benefit salgono da €200 a €250 netti/anno da febbraio 2026.",
      scomposizione: [
        { label: "Aumento minimo tabellare CCNL", perc: 85 },
        { label: "Adeguamento IPCA (inflazione al netto energia)", perc: 10 },
        { label: "Quota TEM (efficientamento organizzativo)", perc: 5 }
      ],
      calcolatore: { livelli: [
        { nome: "B1 (ex 1° livello)", perc: 0.028 },
        { nome: "B2 (ex 2° livello)", perc: 0.033 },
        { nome: "C1 (ex 3° livello)", perc: 0.038 },
        { nome: "C2 (ex 4° livello)", perc: 0.042 },
        { nome: "C3 (ex 5° livello) — medio", perc: 0.046 },
        { nome: "D1 (ex 6° livello)", perc: 0.051 },
        { nome: "D2 (ex 7° livello)", perc: 0.056 }
      ]},
      fondo: { nome: "Cometa", tipo: "Fondo negoziale di categoria", consigliato: true, perche: "Costi di gestione 0,15%/anno (contro il 2% medio bancario). Il datore versa un contributo aggiuntivo dell'1,2% del lordo non appena aderisci — soldi gratis che perdi ogni mese che aspetti.", alternativa: "Fondo aperto Arca Previdenza — flessibile ma 5x più costoso.", link: "https://www.cometa.it", documenti: ["Carta d'identità", "Codice fiscale", "Ultima busta paga", "IBAN"], passi: ["Vai su cometa.it, scarica il modulo (sezione 'Aderire')", "Scegli il comparto: Crescita (under 40), Reddito (40–55), Sicurezza (over 55)", "Indica TFR intero per attivare il contributo datore", "Consegna il modulo firmato alle risorse umane", "Ricevi conferma entro 30 giorni — monitora su cometa.it"] },
      bonusCat: [
        { nome: "Flexible benefit €250 netti/anno (novità 2026)", desc: "Dal 1° gennaio 2026 ogni lavoratore riceve €250 netti di welfare (buoni acquisto, rimborsi scolastici, contributi previdenza). Per il 2026 erogati entro febbraio. Non tassati." },
        { nome: "Fondo Metasalute", desc: "Assistenza sanitaria integrativa inclusa nel CCNL. Visite specialistiche, esami, dentista a costi ridottissimi. Spesso non attivato — verifica con la tua RSU." },
        { nome: "3 permessi imprevisti/anno senza preavviso", desc: "Novità del rinnovo 2025: 3 permessi annui senza preavviso per imprevisti. I PAR collettivi salgono da 5 a 7 giorni/anno." },
        { nome: "Borse di studio figli", desc: "Fino a €1.000 per figli di lavoratori metalmeccanici con buona media scolastica. Richiesta annuale tramite sindacato o RSU." }
      ]
    },

    comm: {
      nome: "Commercio / GDO",
      ccnl: "CCNL Terziario Confcommercio 2024–2027",
      stato: "aggiornato",
      aumenti: [
        { label: "Apr 2023 — già erogato", valore: "+€30/mese (IV liv.)", tipo: "good" },
        { label: "Apr 2024 — già erogato", valore: "+€35/mese (IV liv.)", tipo: "good" },
        { label: "Mar 2025 — già erogato", valore: "+€35/mese (IV liv.)", tipo: "good" },
        { label: "Nov 2025 — già erogato", valore: "+€35/mese (IV liv.)", tipo: "good" },
        { label: "Nov 2026 — prossimo", valore: "+€35/mese (IV liv.)", tipo: "info" },
        { label: "Feb 2027 — finale", valore: "+€70/mese (IV liv.)", tipo: "info" },
        { label: "Totale a regime (feb 2027)", valore: "+€240/mese lordi (IV liv.)", tipo: "good" }
      ],
      note: "Fonte: rinnovo CCNL firmato 22 marzo 2024, valido fino al 31 marzo 2027. Una tantum €350 lordi in 2 rate: luglio 2024 e luglio 2025 — verifica di averla ricevuta. Gli aumenti sono non assorbibili salvo superminimi espressamente concessi come acconti.",
      scomposizione: [
        { label: "Aumento minimo tabellare CCNL", perc: 88 },
        { label: "Adeguamento IPCA (inflazione)", perc: 12 }
      ],
      calcolatore: { livelli: [
        { nome: "7° livello", perc: 0.020 },
        { nome: "6° livello", perc: 0.023 },
        { nome: "5° livello", perc: 0.026 },
        { nome: "4° livello — impiegati", perc: 0.030 },
        { nome: "3° livello", perc: 0.034 },
        { nome: "2° livello", perc: 0.038 },
        { nome: "1° livello / quadri", perc: 0.043 }
      ]},
      fondo: { nome: "Fon.Te", tipo: "Fondo negoziale terziario", consigliato: true, perche: "Contributo datore dell'1,55%. Ottima linea garantita per chi è vicino alla pensione. Gestione trasparente.", alternativa: "Previgest — alternativa con maggiore flessibilità.", link: "https://www.fondofonte.it", documenti: ["Carta d'identità", "Codice fiscale", "Ultima busta paga", "IBAN"], passi: ["Vai su fondofonte.it e clicca 'Aderire'", "Scegli il comparto in base agli anni alla pensione", "Compila il modulo online o scaricalo", "Consegna firmato al datore di lavoro", "Conferma iscrizione via email entro 30 giorni"] },
      bonusCat: [
        { nome: "Una tantum €350 — hai controllato?", desc: "Due rate da €175: luglio 2024 e luglio 2025. Spetta ai lavoratori in forza al 22 marzo 2024. Se non la trovi in busta paga, contatta subito il sindacato." },
        { nome: "EBITER — ente bilaterale commercio", desc: "Rimborsi sanitari, borse di studio, sussidi maternità/malattia. Quasi mai richiesti. Verifica sul sito EBITER della tua provincia." },
        { nome: "Integrazioni malattia", desc: "L'EBITER integra l'indennità INPS nei primi giorni di malattia, coprendo il gap." },
        { nome: "Voucher formazione Formazienda", desc: "Corsi gratuiti di aggiornamento professionale. Richiedibile ogni anno tramite il datore." }
      ]
    },

    edil: {
      nome: "Edilizia",
      ccnl: "CCNL Edilizia industria (in rinnovo)",
      stato: "in-arrivo",
      aumenti: [
        { label: "Ultimi aumenti vigenti", valore: "+€38–55/mese lordi", tipo: "warn" },
        { label: "Adeguamento IPCA 2024", valore: "Automatico", tipo: "info" },
        { label: "Prossimo rinnovo", valore: "In trattativa 2025", tipo: "warn" },
        { label: "Stima prossimo rinnovo", valore: "+€45–65/mese lordi", tipo: "warn" },
        { label: "Cassa Edile provinciale", valore: "Varia per provincia", tipo: "info" }
      ],
      note: "CCNL in fase di rinnovo — importi stimati. Attenzione: lo stipendio reale nell'edilizia comprende anche erogazioni della Cassa Edile provinciale (ferie, gratifica, formazione) da richiedere separatamente.",
      scomposizione: [
        { label: "Aumento minimo tabellare CCNL", perc: 90 },
        { label: "Adeguamento IPCA (inflazione)", perc: 10 }
      ],
      calcolatore: { livelli: [
        { nome: "Operaio comune", perc: 0.024 },
        { nome: "Operaio qualificato", perc: 0.028 },
        { nome: "Operaio specializzato", perc: 0.033 },
        { nome: "Caposquadra", perc: 0.038 }
      ]},
      fondo: { nome: "Prevedi", tipo: "Fondo negoziale edilizia", consigliato: true, perche: "Contributo datore incluso nel CCNL. Accumula anche nei periodi di CIG — fondamentale in un settore con alta discontinuità lavorativa.", alternativa: "Fondo Aperto Generali — per i quadri del settore.", link: "https://www.prevedi.it", documenti: ["Carta d'identità", "Codice fiscale", "Ultima busta paga", "N. iscrizione Cassa Edile"], passi: ["Verifica iscrizione automatica tramite Cassa Edile provinciale", "Se non iscritto, scarica il modulo da prevedi.it", "Scegli il comparto in base all'età", "Porta il modulo alla Cassa Edile o al datore", "Monitora la posizione su prevedi.it"] },
      bonusCat: [
        { nome: "Cassa Edile provinciale — stai richiedendo tutto?", desc: "Rimborsi ferie, gratifica natalizia, formazione pagata. Ogni lavoratore edile ha diritto a queste prestazioni. Contatta la Cassa Edile della tua provincia." },
        { nome: "Formazione sicurezza GRATIS", desc: "I corsi sicurezza obbligatori sono pagati dall'ente bilaterale. Se ti è stato fatto pagare, hai diritto al rimborso." },
        { nome: "Indennità intemperie", desc: "Integrazione del reddito nelle giornate di stop per maltempo. Quasi nessuno la richiede correttamente tramite la Cassa Integrazione Edilizia." },
        { nome: "Fondo Sanitario Edilfin", desc: "Assistenza sanitaria integrativa inclusa nel CCNL edilizia industria." }
      ]
    },

    san: {
      nome: "Sanità pubblica",
      ccnl: "CCNL Comparto Sanità 2022–2024 (firmato 27 ott. 2025)",
      stato: "aggiornato",
      aumenti: [
        { label: "Tabellare infermieri (gen 2024)", valore: "+€135/mese lordi", tipo: "good" },
        { label: "Tabellare OSS (gen 2024)", valore: "+€120/mese lordi", tipo: "good" },
        { label: "Indennità specificità inferm. (2025)", valore: "+€15,66/mese", tipo: "good" },
        { label: "Indennità tutela malato OSS", valore: "+€8,05/mese aggiuntivi", tipo: "good" },
        { label: "Pronto soccorso (dal 2025)", valore: "+€305/mese (solo PS)", tipo: "good" },
        { label: "Arretrati 2022–2024", valore: "€900–€1.270 lordi una tantum", tipo: "good" }
      ],
      note: "Fonte: CCNL firmato 27 ottobre 2025, decorrenza economica retroattiva al 1° gennaio 2024. Aumento medio €172 lordi/mese. Dalla cifra lorda va sottratta l'IVC già percepita (€77,54/mese infermieri, €64,91 OSS). Rinnovo 2025–2027 già in trattativa.",
      scomposizione: [
        { label: "Aumento tabellare contrattuale", perc: 78 },
        { label: "Indennità specificità/tutela malato", perc: 15 },
        { label: "Risorse decentrate aziendali", perc: 7 }
      ],
      calcolatore: { livelli: [
        { nome: "OSS / Operatori base", perc: 0.038 },
        { nome: "Infermieri / Ostetriche", perc: 0.045 },
        { nome: "Tecnici sanitari", perc: 0.042 },
        { nome: "Coordinatori infermieristici", perc: 0.050 }
      ]},
      fondo: { nome: "Perseo Sirio", tipo: "Fondo negoziale pubblico impiego", consigliato: true, perche: "Contributo datore dell'1% attivato con la sola adesione. Non aderire significa regalare soldi allo Stato. Costi tra i più bassi in Italia.", alternativa: "Fondo Espero — per contratti misti pubblico/privato.", link: "https://www.fondoperseosirio.it", documenti: ["Carta d'identità", "Codice fiscale", "Matricola dipendente", "IBAN"], passi: ["Scarica il modulo TFR2 da fondoperseosirio.it", "Compila con codice fiscale, matricola e comparto", "Consegna all'ufficio del personale o DRU", "Adesione efficace dal primo mese successivo", "Monitora su fondoperseosirio.it"] },
      bonusCat: [
        { nome: "Arretrati 2022–2024 — controllali in busta paga", desc: "Tra €900 e €1.270 lordi a seconda del profilo, decorrenza retroattiva al 1° gennaio 2024. Se non li hai ancora visti, contatta l'ufficio del personale della tua ASL." },
        { nome: "Indennità specificità infermieristica — è presente?", desc: "+€15,66/mese dal 2025 per tutti gli infermieri. Se non la vedi in busta paga, segnalalo subito all'ufficio del personale." },
        { nome: "Straordinari infermieri detassati al 5% dal 2025", desc: "Il lavoro straordinario degli infermieri è ora tassato al 5%. L'applicazione è automatica — verifica che sia corretto." },
        { nome: "Pronto soccorso: +€305/mese dal 2025", desc: "Chi lavora nei PS riceve +€305/mese dal 2025, che sale a €366 dal 2026. Verifica che sia in busta paga." }
      ]
    },

    chim: {
      nome: "Chimici / Farmaceutici",
      ccnl: "CCNL Chimico-farmaceutico 2022–2025",
      stato: "aggiornato",
      aumenti: [
        { label: "Aumenti erogati 2022–2025", valore: "+€58–78/mese lordi", tipo: "good" },
        { label: "Premio risultato detassato", valore: "fino a €3.000/anno al 5%", tipo: "good" },
        { label: "Prossimo rinnovo 2026–2029", valore: "Trattative in avvio", tipo: "warn" },
        { label: "Welfare contrattuale", valore: "Obbligatorio da CCNL", tipo: "info" }
      ],
      note: "Tra i CCNL più ricchi per welfare. I premi di risultato sono detassati al 5% se esiste un accordo sindacale depositato in azienda. Verifica con la tua RSU.",
      scomposizione: [
        { label: "Aumento minimo tabellare CCNL", perc: 85 },
        { label: "Adeguamento IPCA (inflazione)", perc: 15 }
      ],
      calcolatore: { livelli: [
        { nome: "Livello C1", perc: 0.034 },
        { nome: "Livello C2", perc: 0.038 },
        { nome: "Livello B", perc: 0.044 },
        { nome: "Livello A", perc: 0.052 }
      ]},
      fondo: { nome: "Fonchim", tipo: "Fondo negoziale chimico-farmaceutico", consigliato: true, perche: "Contributo datore del 2%. Rendimenti medi 5–6% annuo negli ultimi 10 anni. Uno dei migliori fondi negoziali in Italia.", alternativa: "Fondo Previamid — per il settore alimentare affine.", link: "https://www.fonchim.it", documenti: ["Carta d'identità", "Codice fiscale", "Ultima busta paga", "IBAN"], passi: ["Scarica il modulo da fonchim.it sezione 'Aderire'", "Scegli comparto: Sviluppo (under 45), Bilanciato, Garantito", "Indica TFR intero per attivare contributo datore", "Consegna alle risorse umane", "Monitora su fonchim.it"] },
      bonusCat: [
        { nome: "Premio risultato detassato al 5%", desc: "Premi fino a €3.000 tassati al 5% invece dell'aliquota IRPEF ordinaria. Serve accordo sindacale depositato. Verifica con il sindacato." },
        { nome: "Welfare aziendale obbligatorio", desc: "Il CCNL chimico prevede un piano welfare minimo obbligatorio. Se non comunicato, puoi richiederlo formalmente." },
        { nome: "Formazione continua retribuita", desc: "Ore di formazione obbligatorie pagate dall'azienda — diritto contrattuale, non straordinari." },
        { nome: "Fondo sanitario integrativo", desc: "Verifica che la tua azienda abbia attivato la polizza e che tu sia iscritto." }
      ]
    },

    trasp: {
      nome: "Trasporti / Logistica",
      ccnl: "CCNL Logistica e Trasporto merci (in rinnovo)",
      stato: "in-arrivo",
      aumenti: [
        { label: "Ultimi aumenti vigenti", valore: "+€38–52/mese lordi", tipo: "info" },
        { label: "Prossimo rinnovo", valore: "2025–2026 (in corso)", tipo: "warn" },
        { label: "Trasferta fuori comune (esente IRPEF)", valore: "fino a €46,48/giorno", tipo: "info" },
        { label: "Maggiorazione notturno", valore: "+30% paga base", tipo: "info" },
        { label: "Maggiorazione festivo", valore: "+50% paga base", tipo: "info" }
      ],
      note: "CCNL in rinnovo — importi stimati. Molte voci economiche importanti (trasferte, notturni, festivi) sono già in vigore indipendentemente dal rinnovo. Verifica che siano applicate correttamente in busta paga.",
      scomposizione: [
        { label: "Aumento minimo tabellare CCNL", perc: 90 },
        { label: "Adeguamento IPCA (inflazione)", perc: 10 }
      ],
      calcolatore: { livelli: [
        { nome: "Magazziniere", perc: 0.024 },
        { nome: "Autista cat. B", perc: 0.028 },
        { nome: "Autista cat. C/E", perc: 0.034 },
        { nome: "Responsabile magazzino", perc: 0.040 }
      ]},
      fondo: { nome: "Previlog", tipo: "Fondo negoziale logistica e trasporti", consigliato: true, perche: "Contributo datore incluso nel CCNL. Comparto garantito apprezzato per l'alta rotazione del settore.", alternativa: "Fondo Aperto Zurich — compatibile con il settore trasporti.", link: "https://www.previlog.it", documenti: ["Carta d'identità", "Codice fiscale", "Ultima busta paga", "IBAN"], passi: ["Scarica il modulo da previlog.it", "Scegli il comparto in base all'età", "Indica la quota TFR", "Consegna all'HR o al datore", "Controlla la posizione online dopo 30 giorni"] },
      bonusCat: [
        { nome: "Indennità trasferta — stai dichiarando tutto?", desc: "Fino a €46,48/giorno fuori comune non concorrono al reddito imponibile. Se il datore non la eroga correttamente stai pagando più tasse del dovuto." },
        { nome: "Rimborso patente C/E e CQC", desc: "Il rinnovo della patente C/E e la CQC devono essere rimborsati dal datore. Se hai pagato di tasca tua, chiedi il rimborso." },
        { nome: "Maggiorazioni notturno e festivo — controlla", desc: "Notturno +30%, festivo +50% sulla paga base. Sono obbligatorie. Se non le vedi come voce separata in busta paga, segnalalo." },
        { nome: "Fondo sanitario integrativo", desc: "Disponibile per alcune categorie tramite accordi aziendali o enti bilaterali. Verifica con la tua RSU." }
      ]
    }
  },

  bonusGenerali: [
    { categoria: "lavoro", nome: "Bonus 100€ mensile in busta paga", desc: "Ex bonus Renzi, confermato 2025. Spetta se reddito tra €8.500 e €28.000 e imposta lorda supera le detrazioni. Erogato automaticamente.", importo: "+€100/mese", link: "https://www.inps.it" },
    { categoria: "famiglia", nome: "Assegno Unico Universale", desc: "Per ogni figlio sotto i 21 anni. Da €57 a €199/mese per figlio in base all'ISEE. Richiedibile su INPS. Meno del 40% degli aventi diritto lo richiede.", importo: "fino a €199/figlio/mese", link: "https://www.inps.it" },
    { categoria: "studenti", nome: "Detrazione spese universitarie figli", desc: "19% su tasse universitarie, affitto fuori sede, libri per figli a carico. Spesso dimenticata nel 730.", importo: "19% rimborso IRPEF", link: "https://www.agenziaentrate.gov.it" },
    { categoria: "casa", nome: "Detrazione interessi mutuo prima casa", desc: "Fino a €4.000 di interessi passivi detraibili al 19% ogni anno — fino a €760 di rimborso. Va indicata nel 730.", importo: "fino a €760/anno", link: "https://www.agenziaentrate.gov.it" },
    { categoria: "previdenza", nome: "Deduzione contributi fondo pensione", desc: "Versamenti deducibili fino a €5.164,57/anno. Con aliquota al 35% il risparmio reale è circa €1.800.", importo: "fino a €1.800 risparmio IRPEF", link: "https://www.covip.it" },
    { categoria: "salute", nome: "Detrazione spese mediche", desc: "19% delle spese sanitarie eccedenti €129,11. Visite, occhiali, farmaci, dentista. Tieni tutte le ricevute.", importo: "19% sulle spese", link: "https://www.agenziaentrate.gov.it" },
    { categoria: "famiglia", nome: "Bonus nido INPS", desc: "Fino a €3.600/anno per asilo nido. Sale a €3.600 con ISEE sotto €25.000. Meno del 40% degli aventi diritto lo richiede.", importo: "fino a €3.600/anno", link: "https://www.inps.it" },
    { categoria: "lavoro", nome: "Welfare aziendale non tassato", desc: "Buoni pasto, trasporti, rimborsi sanitari non pagano IRPEF fino a €1.000/anno (€2.000 con figli). Puoi chiederlo al datore.", importo: "fino a €1.000 esentasse", link: "https://www.agenziaentrate.gov.it" },
    { categoria: "casa", nome: "Bonus ristrutturazioni 50%", desc: "50% delle spese di ristrutturazione, fino a €96.000. Dilazionato in 10 anni nella dichiarazione dei redditi.", importo: "50% detraibile in 10 anni", link: "https://www.agenziaentrate.gov.it" },
    { categoria: "studenti", nome: "Carta Cultura Giovani (ex 18app)", desc: "€500 per i diciottenni da spendere in libri, musica, cinema, teatro, corsi. Dal 2024 divisa per reddito e merito.", importo: "€500 una tantum", link: "https://www.cartaculturagiovani.gov.it" },
    { categoria: "famiglia", nome: "Congedo parentale all'80%", desc: "Dal 2024 il secondo mese è pagato all'80% (prima 30%). Spetta a entrambi i genitori fino ai 6 anni del figlio.", importo: "80% dello stipendio", link: "https://www.inps.it" },
    { categoria: "casa", nome: "Bonus mobili ed elettrodomestici", desc: "50% su mobili e elettrodomestici classe A+ per abitazioni ristrutturate. Fino a €5.000 di spesa.", importo: "50% fino a €2.500", link: "https://www.agenziaentrate.gov.it" }
  ],

  curiosita: [
    { titolo: "Il TFR in azienda ti costa soldi ogni anno", testo: "Se lasci il TFR in azienda viene rivalutato all'1,5% fisso più il 75% dell'inflazione. Con inflazione bassa, un fondo pensione rende mediamente il doppio o il triplo. La rivalutazione TFR è tassata al 17%, quella del fondo al 20% — ma il rendimento superiore del fondo compensa ampiamente." },
    { titolo: "Il 'cuneo fiscale tagliato' non è quello che pensi", testo: "Quando il governo annuncia 'tagliamo il cuneo fiscale del 7%', non significa che il tuo netto sale del 7%. Un taglio del 7% sul cuneo si traduce in circa il 2-3% di aumento reale in busta paga per i redditi medi." },
    { titolo: "Il fondo di categoria batte quasi sempre la banca", testo: "I fondi negoziali costano tra 0,1% e 0,3% annuo. I fondi bancari costano mediamente il 2%. Su 30 anni, questa differenza vale decine di migliaia di euro in più alla pensione — a parità di versamenti." },
    { titolo: "Con il minimo versamento attivi il contributo del datore", testo: "Con quasi tutti i CCNL basta versare una quota minima (es. 1,2% nei metalmeccanici) per attivare il contributo del datore (1,5–2%). Se non aderisci, quei soldi sono persi — non li ricevi in nessun'altra forma." },
    { titolo: "I figli a carico hanno una soglia nascosta", testo: "Se un figlio supera €4.000 di reddito annuo perdi tutte le detrazioni per lui. La soglia non è comunicata e molti genitori lo dichiarano ancora a carico, rischiando cartelle esattoriali." },
    { titolo: "Il premio di risultato si può detassare", testo: "I premi aziendali fino a €3.000 possono essere tassati al 5% invece dell'aliquota IRPEF ordinaria. Serve un accordo sindacale depositato. Molti lavoratori pagano l'aliquota piena senza saperlo." }
  ],

  notizie: [
    { categoria: "contratti", titolo: "Metalmeccanici: il prossimo aumento scatta il 1° giugno 2026", sommario: "+€53,17 lordi/mese al livello C3. Ecco quanto vale sul netto per ogni livello e come si compone l'aumento.", impatto: "+€38/mese", unitaImpatto: "netto stimato (C3)", coloreImpatto: "#1D9E75", data: "Giugno 2026" },
    { categoria: "contratti", titolo: "Sanità: firmato il CCNL 2022–2024. Hai ricevuto gli arretrati?", sommario: "Firmato il 27 ottobre 2025, retroattivo al 1° gennaio 2024. Arretrati tra €900 e €1.270 lordi per profilo.", impatto: "+€172/mese", unitaImpatto: "lordi medi", coloreImpatto: "#185FA5", data: "Ottobre 2025" },
    { categoria: "fisco", titolo: "Taglio IRPEF: aliquota dal 35% al 33%", sommario: "Il governo annuncia un risparmio 'storico'. I conti reali per un reddito da €30.000 dicono altro.", impatto: "+€21", unitaImpatto: "/ mese reale", coloreImpatto: "#1D9E75", data: "Marzo 2025" },
    { categoria: "bonus", titolo: "Bonus 100€ confermato per il 2025", sommario: "Chi lo riceve, a quali condizioni e perché molti lo perdono con gli aumenti contrattuali.", impatto: "€100", unitaImpatto: "/ mese (se spetta)", coloreImpatto: "#185FA5", data: "Gennaio 2025" },
    { categoria: "contratti", titolo: "Commercio: 5 tranche fino al 2027. Verifica la tua busta paga", sommario: "Totale +€240 al IV livello. Hai ricevuto la una tantum da €350? Due rate: luglio 2024 e luglio 2025.", impatto: "+€240", unitaImpatto: "totale (IV liv.)", coloreImpatto: "#BA7517", data: "Fino feb 2027" }
  ]
};
