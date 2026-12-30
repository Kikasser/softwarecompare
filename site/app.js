/* Portfolio usage events: only trusted actions and affirmative consent; no inputs or result values. */
const portfolioEvent = (() => {
  const sent = new Set();
  return (name) => {
    try {
      if (!['calculator_used','result_generated','download_requested','comparison_completed','file_processed'].includes(name) || sent.has(name) || location.hostname !== 'softwarecompare-fvm.pages.dev' || navigator.globalPrivacyControl === true  || !Array.isArray(window.dataLayer)) return;
      const fc = window.googlefc, statuses = fc?.ConsentModePurposeStatusEnum;
      if (!statuses || typeof statuses.CONSENT_MODE_PURPOSE_STATUS_GRANTED !== 'number' || fc.getGoogleConsentModeValues?.()?.analyticsStoragePurposeConsentStatus !== statuses.CONSENT_MODE_PURPOSE_STATUS_GRANTED) return;
      if (!window.google_tag_manager?.['GTM-K2ZHS7DB']) return;
      window.dataLayer.push({event:name}); sent.add(name);
    } catch (_) { /* Measurement must never interrupt a tool. */ }
  };
})();

/* Shared Google Tag Manager: load only on the production domain after affirmative analytics consent. */
(function () {
  if (location.hostname !== 'softwarecompare-fvm.pages.dev' || !window.gtag || !window.dataLayer ||
      !document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) return;
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  window.googlefc.callbackQueue.push({CONSENT_MODE_DATA_READY: function () {
    var fc = window.googlefc;
    var statuses = fc.ConsentModePurposeStatusEnum;
    var consent = fc.getGoogleConsentModeValues && fc.getGoogleConsentModeValues();
    if (!statuses || !consent || consent.analyticsStoragePurposeConsentStatus !== statuses.CONSENT_MODE_PURPOSE_STATUS_GRANTED) return;
    if (document.getElementById('google-tag-manager') || document.querySelector('script[src*="googletagmanager.com/gtm.js?id=GTM-K2ZHS7DB"]')) return;
    window.gtag('consent', 'update', {analytics_storage: 'granted'});
    window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    var tag = document.createElement('script');
    tag.id = 'google-tag-manager'; tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-K2ZHS7DB';
    document.head.appendChild(tag);
  }});
})();
const $=id=>document.getElementById(id), esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const boot=async()=>{
const editorial=document.getElementById('editorial-guide'); const pageDescription=document.querySelector('meta[name=description]')?.content; const staticHeading=document.querySelector('#app h1')?.textContent;
const offline=!!window.INLINE, db=offline?INLINE:await fetch('/catalog.json').then(r=>r.json()), {products:all,langs,cats,ranges}=db, ids=Object.fromEntries(all.map(p=>[p.slug,p]));
const research=offline?{products:{},guides:{}}:await fetch('/research.json').then(r=>r.ok?r.json():{products:{},guides:{}}).catch(()=>({products:{},guides:{}}));
const path=(offline?location.hash.slice(1):location.pathname).split('/').filter(Boolean);
let lang=Object.keys(langs).includes(path[0])?path.shift():(offline&&location.hash===''?document.documentElement.lang:'es'), t=langs[lang], [route,key]=path;
const translation=offline||lang==='en'?{values:{},plans:{}}:await fetch('/i18n-facts.json').then(r=>{if(!r.ok)throw Error('Translation data unavailable');return r.json()});
const locales=['es','en','fr','de','pt','it'], ix=['es','fr','de','pt','it'].indexOf(lang);
const tr=v=>v==null?'':lang==='en'?v:(translation.values[v]?.[ix]||v);
const planName=a=>lang==='en'?a.name:(translation.plans[a.name]?.[ix]||a.name);
const link=(r='',l=lang)=>(offline?'#':'')+'/'+(l==='es'?'':l+'/')+(r?r.replace(/^\/|\/$/g,'')+'/':'');
const pair=(key||'').split('-vs-').map(k=>ids[k]).filter(Boolean), primary=ids[key];
let cat=cats.includes(route)?route:primary?.cat||pair[0]?.cat||'ai';
const aiPicks=['chatgpt','claude','gemini','grok'];
let picked=route==='ai'&&aiPicks.every(k=>ids[k])?aiPicks.slice():route==='compare'&&pair.length?pair.map(p=>p.slug):route==='products'&&primary?[primary.slug]:all.filter(p=>p.cat===cat).slice(0,3).map(p=>p.slug);
const params=new URLSearchParams(location.search); const requested=(params.get('products')||'').split(',').filter(k=>ids[k]);
if(requested.length&&requested.every(k=>ids[k].cat===cat))picked=[...new Set(requested)].slice(0,4);
let seatsCompare=1,selectedPlans={},differencesOnly=false,hideEmpty=false;
let active=route==='tools'?5:3, weights={},scores={},demo=false,stack=[],costId=picked[0],costChoice='',current='',stackCurrency='USD';
const specific=()=>ranges[cats.indexOf(cat)], catTitle=c=>t[67+cats.indexOf(c)], gen=Array.from({length:19},(_,i)=>48+i).filter(k=>![52,65,66].includes(k));
const fact=(p,k)=>k===48?[...p.plans.map(a=>planText(a)),tr(p.facts['48'])].filter(Boolean).join(' · '):tr(p.facts[k])||(k===49&&p.plans.some(a=>a.value===0)?t[13]:null);
const missing=k=>t[({52:137,65:138,66:139,48:141,50:142})[k]||140];
const money=(v,c)=>new Intl.NumberFormat(lang,{style:'currency',currency:c}).format(v);
function planText(a){return planName(a)+' · '+money(a.value,a.currency)+' / '+t[a.annual?25:24]+' · '+t[a.team?23:22]}
const opt=(v,label,sel=false)=>'<option value="'+esc(v)+'" '+(sel?'selected':'')+'>'+esc(label)+'</option>';
const input=(id,label,html)=>'<label class="field">'+t[label]+html+'</label>';
const check=(id,label)=>'<label class="check"><input id="'+id+'" type="checkbox">'+t[label]+'</label>';
function links(){return '<details class="links"><summary>'+t[43]+'</summary>'+all.map(p=>'<a class="chip" href="'+link('products/'+p.slug)+'">'+esc(p.name)+'</a>').join('')+'</details>'}
const head=primary&&route==='products'?primary.name:route==='compare'&&pair.length?pair.map(p=>p.name).join(' vs '):route==='alternatives'&&primary?t[33]+' · '+primary.name:route==='tools'?t[5]:route==='best'?t[13]:cats.includes(route)?catTitle(cat):t[1];
// Nova: discovery & requirements matching, using only documented catalog data.
const locale={
es:['Explorar','Asistente','Encuentra tu próxima herramienta','Compara opciones con datos del catálogo, sin puntuaciones inventadas.','Tu equipo','Presupuesto anual (USD)','Requisitos a comprobar','Ver coincidencias','Coincidencias documentadas','Plan anual compatible','Sin precio compatible documentado','Sin filtros de presupuesto','Añadir a comparación','Seleccionado','Sin coincidencias. Prueba otros requisitos.','Abrir ficha','Catálogo de software','Todos los productos','Comparar selección','Selección basada en documentación, no una valoración de calidad.','Buscar, comparar y decidir.','Matriz de decisión','Explorar catálogo','Abrir asistente','Precio y límites del catálogo; antes de impuestos y extras.','Coincidencias','Por orden de coincidencia documentada y coste conocido.','Desde','Sin precio documentado','Plan gratuito','Revisado'],
en:['Explore','Find my match','Find your next tool','Compare options using catalog evidence, not invented scores.','Your team','Annual budget (USD)','Requirements to check','Find matches','Documented matches','Compatible annual plan','No documented compatible price','No budget filter','Add to compare','Selected','No matches. Try other requirements.','View profile','Software directory','All products','Compare selection','Based on documented evidence, not a quality rating.','Discover, compare, decide.','Decision matrix','Explore catalog','Open assistant','Catalog prices and limits; before tax and extras.','Matches','Sorted by documented matches and known cost.','From','No documented price','Free plan','Reviewed'],
fr:['Explorer','Assistant','Trouvez votre prochain outil','Comparez les options selon les données documentées.','Votre équipe','Budget annuel (USD)','Critères à vérifier','Voir les résultats','Critères documentés','Plan annuel compatible','Aucun prix compatible documenté','Sans limite de budget','Ajouter au comparatif','Sélectionné','Aucun résultat. Modifiez les critères.','Voir la fiche','Catalogue de logiciels','Tous les produits','Comparer la sélection','Données documentées, pas une note de qualité.','Découvrez, comparez, décidez.','Matrice de décision','Explorer le catalogue','Ouvrir l’assistant','Prix et limites du catalogue, hors taxes et options.','Résultats','Tri par critères documentés et coût connu.','Dès','Prix non documenté','Plan gratuit','Vérifié'],
de:['Entdecken','Assistent','Finde dein nächstes Tool','Vergleiche anhand dokumentierter Daten.','Dein Team','Jahresbudget (USD)','Anforderungen prüfen','Treffer anzeigen','Dokumentierte Treffer','Passender Jahresplan','Kein kompatibler Preis dokumentiert','Ohne Budgetfilter','Zum Vergleich hinzufügen','Ausgewählt','Keine Treffer. Ändere die Kriterien.','Profil ansehen','Software-Katalog','Alle Produkte','Auswahl vergleichen','Dokumentierte Nachweise, keine Qualitätsbewertung.','Entdecken, vergleichen, entscheiden.','Entscheidungsmatrix','Katalog öffnen','Assistent öffnen','Katalogpreise und Limits; ohne Steuern und Extras.','Treffer','Sortiert nach dokumentierten Treffern und bekannten Kosten.','Ab','Preis nicht dokumentiert','Gratis-Tarif','Geprüft'],
pt:['Explorar','Assistente','Encontra a próxima ferramenta','Compara opções com dados documentados.','A tua equipa','Orçamento anual (USD)','Requisitos a verificar','Ver resultados','Correspondências documentadas','Plano anual compatível','Sem preço compatível documentado','Sem filtro de orçamento','Adicionar à comparação','Selecionado','Sem resultados. Altera os requisitos.','Ver ficha','Catálogo de software','Todos os produtos','Comparar seleção','Com base em documentação, não numa nota de qualidade.','Descobre, compara, decide.','Matriz de decisão','Explorar catálogo','Abrir assistente','Preços e limites do catálogo; antes de impostos e extras.','Resultados','Ordenado por critérios documentados e custo conhecido.','Desde','Preço não documentado','Plano gratuito','Revisto'],
it:['Esplora','Assistente','Trova il tuo prossimo strumento','Confronta le opzioni con dati documentati.','Il tuo team','Budget annuale (USD)','Requisiti da verificare','Vedi risultati','Corrispondenze documentate','Piano annuale compatibile','Nessun prezzo compatibile documentato','Senza filtro budget','Aggiungi al confronto','Selezionato','Nessun risultato. Modifica i requisiti.','Vedi scheda','Catalogo software','Tutti i prodotti','Confronta selezione','Basato su documentazione, non sulla qualità.','Scopri, confronta, decidi.','Matrice decisionale','Esplora il catalogo','Apri assistente','Prezzi e limiti del catalogo, prima di tasse ed extra.','Risultati','Ordinato per requisiti documentati e costo noto.','Da','Prezzo non documentato','Piano gratuito','Verificato']
}[lang]||[];
const tabs=[3,143,144,5], tabLabel=k=>k===143?locale[0]:k===144?locale[1]:t[k];

const ui=({
 es:['Guía de compra','Para qué utilizarlo','Qué debes comprobar','Fuente oficial','Investigación de producto','Guías por categoría','Comparar herramientas','Selección por presupuesto y uso','Ejemplos de uso documentados, no puntuaciones. El coste es solo la suscripción compatible más económica del catálogo; verifica que incluya las funciones que necesitas.','Moneda','Sin tarifa compatible en el catálogo','Sin coincidencias dentro del presupuesto','Est. anual','Plan de entrada de pago','Guía completa'],
 en:['Buying guide','Best used for','What to check','Official source','Product research','Category guides','Compare tools','Shortlist by budget and use','Documented use cases, not scores. Cost is the cheapest compatible subscription in the catalogue; verify that it includes the features you need.','Currency','No compatible catalogue price','No matches within budget','Est. annual','Entry paid plan','Full guide'],
 fr:['Guide d’achat','Cas d’utilisation','Points à vérifier','Source officielle','Recherche produit','Guides par catégorie','Comparer','Sélection par budget','Cas documentés, pas de scores. Vérifiez les fonctions du forfait.','Devise','Aucun tarif compatible','Aucun résultat','Est. annuelle','Premier forfait payant','Guide'],
 de:['Kaufberatung','Anwendungsfall','Was zu prüfen ist','Offizielle Quelle','Produktrecherche','Kategorieratgeber','Vergleichen','Auswahl nach Budget','Dokumentierte Anwendungsfälle, keine Bewertungen. Prüfe die Funktionen des Tarifs.','Währung','Kein passender Tarif','Keine Treffer','Jahreskosten','Einstiegstarif','Ratgeber'],
 pt:['Guia de compra','Caso de uso','O que verificar','Fonte oficial','Pesquisa de produto','Guias por categoria','Comparar','Seleção por orçamento','Casos documentados, sem notas. Verifica as funções do plano.','Moeda','Sem tarifa compatível','Sem resultados','Est. anual','Plano pago inicial','Guia'],
 it:['Guida all’acquisto','Caso d’uso','Cosa verificare','Fonte ufficiale','Ricerca prodotto','Guide per categoria','Confronta','Selezione per budget','Casi documentati, non punteggi. Verifica le funzioni del piano.','Valuta','Nessuna tariffa compatibile','Nessun risultato','Stima annuale','Piano a pagamento iniziale','Guida']
})[lang];
const L=locales.indexOf(lang);
const evidence=p=>research.products[p.slug];
function evidenceText(p){const e=evidence(p);return e?'<div class="evidence-note"><b>'+ui[1]+'</b><p>'+esc(e.use[L])+'</p><b>'+ui[2]+'</b><p>'+esc(e.note[L])+'</p><a href="'+esc(e.source)+'" target="_blank" rel="noopener">'+ui[3]+' ↗</a> <small>'+esc(research.date)+'</small></div>':''}
function guide(c){const g=research.guides[c];if(!g)return '';const ps=all.filter(p=>p.cat===c&&evidence(p));return '<section class="research-section"><div class="section-heading"><div><small class="eyebrow">'+ui[0]+' / '+catTitle(c)+'</small><h2>'+esc(g[0][L])+'</h2></div><a class="quiet" href="'+link('guides',lang)+'#'+c+'">'+ui[14]+' →</a></div><div class="research-intro"><p>'+esc(g[1][L])+'</p><p>'+esc(g[2][L])+'</p></div><div class="research-grid">'+ps.map(p=>'<article class="research-card"><div class="product-name">'+symbol(p)+'<a href="'+link('products/'+p.slug)+'"><b>'+esc(p.name)+'</b></a></div>'+evidenceText(p)+'</article>').join('')+'</div></section>'}

const activeProducts=all.filter(p=>p.cat===cat).slice(0,3);
const iconColors=Array(6).fill('#feefb8');
function symbol(p){const i=cats.indexOf(p.cat);return '<span class="monogram" style="--product-color:'+iconColors[i]+'">'+esc(p.name.slice(0,2).toUpperCase())+'</span>'}
function cheapestPlan(p,seats,currency='USD'){return p.plans.filter(a=>a.currency===currency&&(!a.min||seats>=a.min)&&(!a.max||seats<=a.max)).map(a=>({...a,year:a.value*(a.annual?1:12)*(a.team?1:seats)})).sort((a,b)=>a.year-b.year)[0]}
function previewBoard(){return '<div class="visual-board"><div class="board-head"><div class="visual-top"><span></span><span></span><span></span></div><span class="board-status">● '+locale[30]+'</span></div><div class="board-title"><span>'+locale[21]+'</span><b>'+catTitle(cat)+'</b></div>'+activeProducts.map((p,i)=>{let plan=p.plans.find(a=>a.value>0&&a.currency==='USD'&&(!a.min||a.min===1))||p.plans.find(a=>a.value===0);return '<div class="board-product">'+symbol(p)+'<div><b>'+esc(p.name)+'</b><small>'+esc(plan?planName(plan):locale[30])+'</small></div><strong>'+(plan?money(plan.value,plan.currency)+' / '+t[plan.annual?25:24]:locale[28])+'</strong></div>'}).join('')+'<div class="board-foot"><span>'+ui[6]+'</span><span>↗</span></div></div>'}

const navWords=({
 es:['Categorías','Herramientas','Idioma','Guías de compra','Planificador de software','Privacidad y cookies','Información del sitio','Español'],
 en:['Categories','Tools','Language','Buying guides','Software planner','Privacy and cookies','Site information','English'],
 fr:['Catégories','Outils','Langue','Guides d’achat','Planificateur logiciel','Confidentialité et cookies','Informations du site','Français'],
 de:['Kategorien','Werkzeuge','Sprache','Kaufratgeber','Software-Planer','Datenschutz und Cookies','Website-Informationen','Deutsch'],
 pt:['Categorias','Ferramentas','Idioma','Guias de compra','Planeador de software','Privacidade e cookies','Informação do site','Português'],
 it:['Categorie','Strumenti','Lingua','Guide all’acquisto','Pianificatore software','Privacy e cookie','Informazioni sul sito','Italiano']
})[lang];
function headerMenu(){
 const names={es:'Español',en:'English',fr:'Français',de:'Deutsch',pt:'Português',it:'Italiano'};
 const menu=(label,body,cls='')=>'<details class="nav-select '+cls+'"><summary>'+label+'<span class="chev" aria-hidden="true">▾</span></summary><div class="nav-menu">'+body+'</div></details>';
 const categoryMenu=menu(navWords[0],cats.map((c,i)=>'<a href="'+link(c)+'"><span>'+catTitle(c)+'</span><small>'+all.filter(p=>p.cat===c).length+'</small></a>').join(''));
 const toolMenu=menu(navWords[1],'<a href="#work" data-tab="3">'+t[3]+'</a><a href="#work" data-tab="143">'+locale[0]+'</a><a href="#work" data-tab="144">'+locale[1]+'</a><a href="#work" data-tab="5">'+t[5]+'</a><a href="'+link('software-budget',lang==='es'?'es':'en')+'">'+navWords[4]+(['es','en'].includes(lang)?'':' (EN)')+'</a>');
 const languageMenu=menu('<span aria-hidden="true">◎</span> '+names[lang],locales.map(l=>'<a lang="'+l+'" hreflang="'+l+'" href="'+link(path.join('/'),l)+(offline?'':location.search)+'" '+(l===lang?'aria-current="page"':'')+'><span>'+names[l]+'</span><span class="lang-code">'+l.toUpperCase()+(l===lang?' ✓':'')+'</span></a>').join(''),'lang-menu');
 return '<nav class="main-nav" aria-label="'+navWords[1]+'">'+categoryMenu+toolMenu+'<a href="'+link('guides')+'">'+navWords[3]+' ↗</a></nav>'+languageMenu;
}


const localLab=!offline&&['en','es'].includes(lang),say=(a,b)=>lang==='es'?b:a;
const labLink=localLab?'<a class="lab-jump" href="'+link('lab')+'">'+say('Decision lab','Laboratorio')+' ↗</a>':'';
if(localLab&&route==='products'&&primary){
 try{if(localStorage.getItem('sc-optin')==='yes'){
 const old=JSON.parse(localStorage.getItem('sc-visits')||'[]');
 localStorage.setItem('sc-visits',JSON.stringify([primary.slug,...old.filter(s=>s!==primary.slug)].slice(0,8)))
 }}catch{}
}
const fieldnote=editorial?.querySelector('.decision');
document.documentElement.lang=lang;
$('app').innerHTML='<header><a class="brand" href="'+link()+'"><i></i>Software<span>Compare</span></a>'+headerMenu()+'</header><main><section class="hero"><div><small class="hero-kicker"><span class="pulse-dot"></span> SOFTWARECOMPARE / STUDIO</small><h1>'+esc(localLab&&!route?say('Choose smarter software. Spend less. Work better.','Elige mejor software. Gasta menos. Trabaja mejor.'):staticHeading||head)+'</h1><p>'+esc(pageDescription||t[2])+'</p><div class="hero-actions">'+labLink+'<a class="hero-cta" href="#work" id="go">'+t[39]+' <span aria-hidden="true">→</span></a><a class="hero-secondary" href="#work" data-tab="144">✦ '+locale[23]+'</a></div><div class="hero-metrics"><span><b>'+all.length+'</b> '+t[7]+'</span><span><b>'+cats.length+'</b> '+t[136]+'</span><span><b>'+Object.keys(langs).length+'</b> '+t[62]+'</span></div></div><div class="art" aria-hidden="true">'+previewBoard()+'</div></section>'+(!route?({"en": "<section class=\"ws-feature\" aria-label=\"Software rollout &amp; procurement planner\"><div><h2>Software rollout &amp; procurement planner</h2><p>Build a software stack, check documented seat limits and estimate first-year subscription and rollout costs by currency.</p></div><a href=\"/en/software-budget/\">Open workspace →</a></section>", "es": "<section class=\"ws-feature\" aria-label=\"Planificador de compra e implantación de software\"><div><h2>Planificador de compra e implantación de software</h2><p>Construye tu stack de software, comprueba los límites documentados de usuarios y estima suscripciones e implantación por moneda.</p></div><a href=\"/software-budget/\">Abrir planificador →</a></section>", "fr": "<section class=\"ws-feature\" aria-label=\"Planificateur d’achat et de déploiement logiciel\"><div><h2>Planificateur d’achat et de déploiement logiciel</h2><p>Composez votre ensemble de logiciels, vérifiez les limites de licences et estimez les coûts d’abonnement et de déploiement par devise.</p></div><a href=\"/en/software-budget/\">Ouvrir (anglais) →</a></section>", "de": "<section class=\"ws-feature\" aria-label=\"Planer für Softwarebeschaffung und Einführung\"><div><h2>Planer für Softwarebeschaffung und Einführung</h2><p>Software-Stack erstellen, dokumentierte Lizenzgrenzen prüfen und Abo- sowie Einführungskosten nach Währung schätzen.</p></div><a href=\"/en/software-budget/\">Öffnen (Englisch) →</a></section>", "pt": "<section class=\"ws-feature\" aria-label=\"Planeador de compra e implementação de software\"><div><h2>Planeador de compra e implementação de software</h2><p>Cria o teu conjunto de software, verifica os limites de utilizadores e estima custos de subscrição e implementação por moeda.</p></div><a href=\"/en/software-budget/\">Abrir (inglês) →</a></section>", "it": "<section class=\"ws-feature\" aria-label=\"Pianificatore di acquisto e implementazione software\"><div><h2>Pianificatore di acquisto e implementazione software</h2><p>Crea il tuo stack, verifica i limiti di utenti documentati e stima i costi di abbonamento e implementazione per valuta.</p></div><a href=\"/en/software-budget/\">Apri (inglese) →</a></section>"}[lang]||""):"")+'<section class="categories" aria-label="'+t[109]+'">'+cats.map((c,i)=>'<a class="category-card '+(c===cat?'chosen':'')+'" href="'+link(c)+'"><span class="category-icon">'+['AI','↯','⌘','▦','◎','✓'][i]+'</span><b>'+catTitle(c)+'</b><small>'+all.filter(p=>p.cat===c).length+' '+t[7]+'</small></a>').join('')+'</section><div class="work" id="work"><aside class="side"><h2>'+t[7]+'</h2>'+input('cat',6,'<select id="cat">'+cats.map(c=>opt(c,catTitle(c),c===cat)).join('')+'</select>')+input('search',14,'<input type="search" id="search">')+check('free',13)+(route==='alternatives'&&primary?check('cheaper',102):'')+input('budget',32,'<input id="budget" type="number" min="0" step=".01">')+'<button id="resetfilters" class="quiet">'+t[113]+'</button><small id="count"></small><div class="picks" id="picks"></div><small>'+t[125]+'</small></aside><div class="workspace"><div id="selection" class="selection"></div><nav class="tabs" aria-label="'+t[3]+'">'+tabs.map(k=>'<button id="tab'+k+'">'+(k===144?'✦ ':'')+tabLabel(k)+'</button>').join('')+'</nav><section class="panel" id="panel"></section></div></div><h2>'+t[44]+'</h2><div class="featured">'+db.pairs.map(keys=>'<a class="chip" href="'+link('compare/'+keys.join('-vs-'))+'">'+keys.map(k=>ids[k].name).join(' vs ')+'</a>').join('')+'</div>'+links()+'<nav class="featured">'+cats.map(c=>'<a class="chip" href="'+link(c)+'">'+catTitle(c)+'</a>').join('')+'<a class="chip" href="'+link('best/free-ai-tools')+'">'+t[13]+'</a><a class="chip" href="'+link('tools/software-cost-calculator')+'">'+t[5]+'</a></nav><details><summary>'+t[37]+'</summary><p>'+t[38]+'</p></details></main><footer><b>SoftwareCompare</b><button id="privacy">'+t[34]+'</button> · <a href="/privacidad/">'+navWords[5]+'</a> · <a href="/aviso-legal/">'+navWords[6]+'</a> · <a href="'+(lang==="es"?"/":"/"+lang+"/")+"contact/"+'">'+({"es": "Sobre mí y contacto", "en": "About me and contact", "fr": "À propos de moi et contact", "de": "Über mich und Kontakt", "pt": "Sobre mim e contacto", "it": "Chi sono e contatti"}[lang]||"About me and contact")+'</a></footer><dialog id="dlg"><h2>'+t[34]+'</h2><p>'+t[35]+'</p><button id="close">'+t[36]+'</button></dialog>';
if(editorial){
 const priceBlock=editorial.querySelector('.editorial-plans');if(priceBlock){const entries=route==='products'&&primary?[primary]:route==='compare'?pair:picked.map(k=>ids[k]);priceBlock.innerHTML=entries.map(p=>'<article><h3><a href="'+link('products/'+p.slug)+'">'+esc(p.name)+'</a></h3><ul>'+p.plans.map(a=>'<li>'+esc(planText(a))+'</li>').join('')+'</ul><p><small>'+t[45]+' '+esc(p.reviewed)+' · <a href="'+esc(p.source)+'" target="_blank" rel="noopener">'+t[10]+'</a></small></p></article>').join('')}
 document.querySelector('#app main').append(editorial)
}

const desk=document.createElement('div');desk.id='researchDesk';document.querySelector('.work').before(desk);
function refreshDesk(){desk.innerHTML=primary&&route==='products'&&evidence(primary)?'<section class="research-section"><h2>'+ui[4]+' · '+esc(primary.name)+'</h2>'+evidenceText(primary)+'</section>':guide(cat)}
refreshDesk();
const hero=document.querySelector('.hero');
if(localLab&&!route){
 const finder=document.createElement('div');finder.className='quick';
 finder.innerHTML='<input type="search" autocomplete="off" aria-label="'+say('Find a product','Buscar producto')+'" placeholder="'+say('Search 52 products, e.g. Notion','Busca entre 52 productos, p. ej. Notion')+'"><div aria-live="polite"></div>';
 hero.querySelector('.hero-actions').before(finder);
 const input=finder.firstChild,results=finder.lastChild;
 input.oninput=()=>{const q=input.value.trim().toLowerCase();results.replaceChildren();if(!q)return;for(const p of all.filter(p=>p.name.toLowerCase().includes(q)).slice(0,6)){let a=document.createElement('a');a.textContent=p.name+' ↗';a.href=link('products/'+p.slug);results.append(a)}if(!results.children.length)results.textContent=say('No matches. Try a shorter name.','Sin resultados. Prueba un nombre más corto.')};
 input.onkeydown=e=>{if(e.key==='Escape'){input.value='';results.replaceChildren()}if(e.key==='Enter')results.firstElementChild?.click()}
}
if(fieldnote){if(route==='compare')hero.after(fieldnote);else desk.before(fieldnote)}
if(localLab&&route==='products'&&primary){
 const panel=document.createElement('aside');panel.className='decision';
 const lines=primary.plans.filter(a=>a.value>0).map(a=>{
 const cells=[1,5,20].map(n=>n<(a.min||1)||n>(a.max||Infinity)?'—':money(a.value*(a.annual?1:12)*(a.team?1:n),a.currency));
 return '<tr><th scope="row">'+esc(planName(a))+' · '+(a.annual?say('annual','anual'):say('monthly','mensual'))+'</th>'+cells.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>'
 });
 panel.innerHTML='<small>'+say('Budget test','Prueba de presupuesto')+' / '+esc(primary.reviewed)+'</small><h2>'+esc(primary.name)+say(' at 1, 5 and 20 seats',' para 1, 5 y 20 usuarios')+'</h2>'+(lines.length?'<p>'+say('Annual spend at listed paid rates. A dash means outside known seat limits. Confirm unlisted caps, usage charges and tax before committing.','Gasto anual según tarifas de pago. El guion indica que se supera un límite conocido. Confirma los límites no publicados, el consumo y los impuestos.')+'</p><div class="scroll" tabindex="0"><table><thead><tr><th>Plan</th><th>1</th><th>5</th><th>20</th></tr></thead><tbody>'+lines.join('')+'</tbody></table></div>':'<p>'+say('No paid quote in the catalog. Request three quotes at these team sizes, including minimum commitment, renewal price and export fees. A missing rate is not a zero cost.','Sin oferta de pago en el catálogo. Solicita tres presupuestos para estos tamaños con compromiso mínimo, renovación y exportación. La falta de precio no implica gratuidad.')+'</p>')+'<a href="'+link('lab')+'#tco">'+say('Model a five-year contract','Simular un contrato de cinco años')+' →</a>';
 const star=document.createElement('button');star.type='button';star.style.margin='12px';star.textContent=say('☆ Save on this device','☆ Guardar en este dispositivo');
 star.onclick=()=>{try{const fav=JSON.parse(localStorage.getItem('sc-stars')||'[]');localStorage.setItem('sc-stars',JSON.stringify([...new Set([...fav,primary.slug])]));star.textContent=say('★ Saved','★ Guardado')}catch{star.textContent=say('Storage unavailable','Sin almacenamiento')}};
 const shelf=document.createElement('a');shelf.href=link('lab')+'#shelf';shelf.textContent=say('Shortlist','Tu selección');panel.append(star,shelf);desk.before(panel)
}
if(!route){const extra=document.createElement('section');extra.className='research-section category-research';extra.innerHTML='<div class="section-heading"><h2>'+ui[5]+'</h2></div><div class="research-grid">'+cats.map(c=>'<a class="research-card guide-link" href="'+link('guides',lang)+'#'+c+'"><small class="eyebrow">'+catTitle(c)+'</small><h3>'+esc(research.guides[c]?.[0][L]||catTitle(c))+'</h3><p>'+esc(research.guides[c]?.[1][L]||'')+'</p><span>'+ui[14]+' →</span></a>').join('')+'</div>';document.querySelector('.work').after(extra)}

$('go').onclick=e=>{e.preventDefault();active=3;render();$('work').scrollIntoView()};document.querySelectorAll('[data-tab]').forEach(a=>a.onclick=e=>{e.preventDefault();active=+a.dataset.tab;render();$('work').scrollIntoView()});$('privacy').onclick=()=>$('dlg').showModal();$('close').onclick=()=>$('dlg').close();
const menus=[...document.querySelectorAll('.nav-select')];menus.forEach(m=>m.addEventListener('toggle',()=>{if(m.open)menus.filter(x=>x!==m).forEach(x=>x.open=false)}));
document.addEventListener('click',e=>menus.filter(m=>!m.contains(e.target)).forEach(m=>m.open=false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menus.filter(m=>m.open).forEach(m=>{m.open=false;m.querySelector('summary').focus()})}});
document.querySelectorAll('.nav-menu a[data-tab]').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
if(offline)window.onhashchange=()=>location.reload();
function requirements(){}
function rate(p,team){return Math.min(...(p?.plans||[]).filter(a=>a.currency==='USD'&&a.value>0&&a.team===team).map(a=>a.value/(a.annual?12:1)))}
function candidates(){return all.filter(p=>p.cat===cat&&!(route==='alternatives'&&primary===p)).filter(p=>(!$('cheaper')?.checked||([true,false].some(unit=>Number.isFinite(rate(primary,unit))&&rate(p,unit)<rate(primary,unit))))&&p.name.toLowerCase().includes($('search').value.trim().toLowerCase())&&(!$('free').checked||p.plans.some(a=>a.value===0))&&($('budget').value===''||p.plans.some(a=>a.currency==='USD'&&a.value/(a.annual?12:1)<=+$('budget').value)))}
function choices(){const ps=candidates();$('count').textContent=ps.length+' '+t[110]+' · '+picked.length+'/4';$('selection').innerHTML='<div class="selection-head"><b>'+t[111]+' <span class="counter">'+picked.length+'/4</span></b><button id="clearSelection" class="quiet">'+t[112]+'</button></div><div class="selection-pills">'+picked.map(k=>'<button class="selected-pill" data-remove="'+esc(k)+'" aria-label="'+esc(t[28]+' '+ids[k].name)+'">'+esc(ids[k].name)+' <span aria-hidden="true">×</span></button>').join('')+(picked.length?'':'<small>'+t[122]+'</small>')+'</div>';$('clearSelection').onclick=()=>{picked=[];choices();render()};$('selection').querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{picked=picked.filter(k=>k!==b.dataset.remove);choices();render()});$('picks').innerHTML=ps.map(p=>'<label class="check"><input type="checkbox" value="'+p.slug+'" '+(picked.includes(p.slug)?'checked':picked.length>=4?'disabled':'')+'>'+esc(p.name)+'</label>').join('')||t[40];$('picks').querySelectorAll('input').forEach(el=>el.onchange=()=>{picked=el.checked?[...picked,el.value]:picked.filter(v=>v!==el.value);demo=false;choices();render()})}
function applyFilter(){choices();if(active===143)catalog();}
$('resetfilters').onclick=()=>{['search','budget'].forEach(k=>$(k).value='');$('free').checked=false;if($('cheaper'))$('cheaper').checked=false;applyFilter()};
$('cat').onchange=e=>{cat=e.target.value;refreshDesk();['search','budget'].forEach(k=>$(k).value='');$('free').checked=false;requirements();picked=candidates().slice(0,3).map(p=>p.slug);costId=picked[0];costChoice='';demo=false;choices();render()};if($('cheaper'))$('cheaper').oninput=applyFilter;['search','free','budget'].forEach(k=>$(k).oninput=applyFilter);
tabs.forEach(k=>$('tab'+k).onclick=()=>{active=k;render()});
const quotaLabels=[
 'Suscripciones individuales · Precios de referencia en USD. El precio local, los impuestos y las promociones pueden variar.',
 'Individual subscriptions · USD list prices. Local prices, taxes and promotions may vary.',
 'Abonnements individuels · Tarifs en USD. Prix locaux, taxes et promotions variables.',
 'Einzelabos · Listenpreise in USD. Lokale Preise, Steuern und Angebote können abweichen.',
 'Subscrições individuais · Preços em USD. Os preços locais, impostos e promoções podem variar.',
 'Abbonamenti individuali · Prezzi di listino in USD. Prezzi locali, imposte e promozioni possono variare.'
];
function quotaNotes(ps){
 const items=ps.filter(p=>p.usageSource);
 if(!items.length)return '';
 return '<section class="sc-allowances"><h3>'+esc(t[77])+'</h3><p>'+esc(quotaLabels[L])+'</p><div>'+items.map(p=>
  '<article><h4>'+esc(p.name)+'</h4><p>'+esc(fact(p,77))+'</p><p>'+esc(fact(p,53))+'</p><a target="_blank" rel="noopener" href="'+esc(p.usageSource)+'">'+esc(t[10])+' ↗</a></article>'
 ).join('')+'</div></section>';
}
function compare(ps){
for(const p of ps)if(!(p.slug in selectedPlans)&&p.plans.length){const paid=p.plans.findIndex(a=>a.value>0&&(!p.usageSource||!a.annual));selectedPlans[p.slug]=paid>=0?String(paid):''}
const costCards=ps.map(p=>'<article class="cost-card"><div class="product-name"><span class="monogram">'+esc(p.name.slice(0,2).toUpperCase())+'</span><div><a href="'+link('products/'+p.slug)+'"><b>'+esc(p.name)+'</b></a><small>'+t[45]+' '+esc(p.reviewed)+'</small></div></div><label class="field">'+t[124]+'<select data-plan="'+p.slug+'">'+(p.plans.length?opt('',t[124],!selectedPlans[p.slug])+p.plans.map((a,i)=>opt(String(i),planText(a),String(i)===selectedPlans[p.slug])).join(''):opt('',t[123]))+'</select></label><div class="annual-cost" id="annual-'+p.slug+'">—</div><small>'+t[116]+'</small><div class="profile-links"><a href="'+link('products/'+p.slug)+'">'+t[114]+'</a><a href="'+esc(p.source)+'" target="_blank" rel="noopener">'+t[10]+' ↗</a></div></article>').join('');
$('panel').innerHTML='<div class="panel-title"><div><small class="eyebrow">'+catTitle(cat)+'</small><h2>'+t[3]+'</h2></div><div class="flex"><button id="csv" class="quiet" '+(!ps.length?'disabled':'')+'>'+t[119]+'</button>'+(!offline&&ps.length?'<button id="share" class="quiet">'+t[129]+'</button>':'')+'</div></div><p class="muted">'+t[[104,103,105,106,107,108][cats.indexOf(cat)]]+'</p>'+(ps.length?'<section class="pricing"><div class="panel-title"><h3>'+t[115]+'</h3><label class="seat-label">'+t[117]+' <input id="teamSeats" type="number" min="1" max="100000" step="1" value="'+seatsCompare+'"></label></div><div class="cost-grid">'+costCards+'</div><small>'+t[118]+' '+t[135]+'</small></section>'+quotaNotes(ps)+'<div class="matrix-head"><h3>'+t[8]+' + '+t[9]+'</h3><div class="matrix-filters">'+check('diff',12)+'</div></div><div class="scroll" tabindex="0" role="region" aria-label="'+t[3]+'" id="matrix"></div><p class="muted small-note">'+t[126]+' '+({es:'Información traducida; los nombres comerciales se mantienen.',en:'Product and plan names are retained.',fr:'Informations traduites ; les noms commerciaux sont conservés.',de:'Übersetzte Informationen; Produkt- und Tarifnamen bleiben erhalten.',pt:'Informação traduzida; nomes comerciais mantidos.',it:'Informazioni tradotte; nomi commerciali mantenuti.'}[lang])+'</p><div class="source-list">'+ps.map(p=>'<div class="row"><b>'+esc(p.name)+'</b> · <a href="'+esc(p.source)+'" target="_blank" rel="noopener">'+t[10]+'</a> '+[p.extra,...(p.refs||[])].filter(Boolean).map((u,i)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener">['+(i+2)+']</a>').join(' ')+' · '+t[45]+' '+esc(p.reviewed)+' · <a href="'+link('alternatives/'+p.slug)+'">'+t[33]+'</a></div>').join('')+'</div>':'<div class="empty-state">'+t[122]+'</div>');
if(!ps.length)return;
if($('share'))$('share').onclick=async()=>{const u=new URL(link(cat),location.origin);u.searchParams.set('products',picked.join(','));try{await navigator.clipboard.writeText(u.href);$('share').textContent=t[130]}catch{window.prompt(t[128],u.href)}};
function annual(){let input=$('teamSeats');if(input.validity.valid&&input.value!=='')seatsCompare=+input.value;for(const p of ps){const choice=selectedPlans[p.slug], a=choice!==undefined&&choice!==''?p.plans[+choice]:null, el=$('annual-'+p.slug);el.textContent=!a?'—':!input.validity.valid||!input.value||((a.max&&seatsCompare>a.max)||(a.min&&seatsCompare<a.min))?t[134]:money(a.value*(a.annual?1:12)*(a.team?1:seatsCompare),a.currency);}}
$('teamSeats').oninput=annual;document.querySelectorAll('[data-plan]').forEach(el=>{el.onchange=()=>{selectedPlans[el.dataset.plan]=el.value;annual()}});annual();
function table(){let body='';for(const [label,keys] of [[8,gen],[9,specific()]]){let rows='';for(const k of keys){let values=ps.map(p=>fact(p,k)||'');if(values.some(v=>!v)||(differencesOnly&&new Set(values).size<2))continue;rows+='<tr><th scope="row">'+t[k]+'</th>'+values.map(v=>'<td class="'+(v?'':'none')+'">'+esc(v||missing(k))+'</td>').join('')+'</tr>'}if(rows)body+='<tr class="group"><th colspan="'+(1+ps.length)+'">'+t[label]+'</th></tr>'+rows}const keys=[...gen,...specific()];$('matrix').innerHTML='<table><thead><tr><th scope="col">'+t[6]+'</th>'+ps.map(p=>'<th scope="col"><a href="'+link('products/'+p.slug)+'">'+esc(p.name)+'</a></th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>'}
$('diff').checked=differencesOnly;$('diff').onchange=e=>{differencesOnly=e.target.checked;table()};table();
$('csv').onclick=()=>{const safe=v=>{let text=String(v??'');if(/^[=+@\-\t\r]/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"'};const rows=[[t[6],...ps.map(p=>p.name)],...[...gen,...specific()].filter(k=>ps.every(p=>fact(p,k))).map(k=>[t[k],...ps.map(p=>fact(p,k))]),[t[10],...ps.map(p=>p.source)],[t[45],...ps.map(p=>p.reviewed)]];const blob=new Blob(['\ufeff'+rows.map(r=>r.map(safe).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='softwarecompare.csv';a.click();portfolioEvent('download_requested');setTimeout(()=>URL.revokeObjectURL(u),1000)};
}
function costs(){
let p=ids[costId]||all[0];costId=p.slug;
$('panel').innerHTML='<h2>'+t[5]+'</h2><div class="flex">'+input('',7,'<select id="costp">'+all.map(a=>opt(a.slug,a.name,a===p)).join('')+'</select>')+input('',21,'<select id="plan">'+p.plans.map((a,i)=>opt(i,planText(a),String(i)===costChoice)).join('')+opt('manual',t[31],costChoice==='manual'||!p.plans.length)+'</select>')+'</div><div class="flex">'+input('',20,'<input id="seats" class="num" type="number" min="1" step="1" value="1">')+input('',26,'<input id="amount" class="num" type="number" min="0" step=".01">')+'<select id="cur" aria-label="ISO 4217">'+['USD','EUR','GBP'].map(c=>opt(c,c)).join('')+'</select><select id="period" aria-label="'+t[26]+'">'+opt(0,t[24])+opt(1,t[25])+'</select><select id="unit" aria-label="'+t[20]+'">'+opt(0,t[22])+opt(1,t[23])+'</select></div><p><output class="stat" id="estimate"></output></p><button class="cta" id="add">'+t[27]+'</button><p><small>'+t[47]+'</small></p><hr><h3>Stack</h3><div id="basket"></div><div class="flex">'+input('',30,'<input id="current" type="number" min="0" step=".01" value="'+esc(current)+'">')+'<select id="base" aria-label="ISO 4217">'+['USD','EUR','GBP'].map(c=>opt(c,c,c===stackCurrency)).join('')+'</select></div><output id="saving"></output>';
$('costp').onchange=e=>{costId=e.target.value;costChoice='';costs()};const seats=$('seats'),amount=$('amount'),period=$('period'),unit=$('unit'),cur=$('cur');
function amountYear(){return seats.value&&seats.validity.valid&&amount.value!==''&&amount.validity.valid?+amount.value*(+period.value?1:12)*(+unit.value?1:+seats.value):null}
function recalc(){let v=amountYear();$('estimate').textContent=v===null?t[19]:money(v,cur.value)+' / '+t[25];$('add').disabled=v===null}
function select(){costChoice=$('plan').value;let a=p.plans[+costChoice];let manual=costChoice==='manual';seats.max=!manual&&a.max?a.max:'';seats.min=!manual&&a.min?a.min:1;amount.value=manual?'':a.value;period.value=manual?'0':+a.annual;unit.value=manual?'0':+a.team;cur.value=manual?stackCurrency:a.currency;[amount,period,unit,cur].forEach(el=>el.disabled=!manual);recalc()}
$('plan').onchange=select;[seats,amount,period,unit,cur].forEach(el=>el.oninput=recalc);select();
function basket(){let totals={};for(const line of stack)totals[line.currency]=(totals[line.currency]||0)+line.year;$('basket').innerHTML=stack.map((s,i)=>'<div class="stackitem row"><span>'+esc(s.name)+' · '+money(s.year,s.currency)+'</span><button data-line="'+i+'">'+t[28]+'</button></div>').join('')+'<strong>'+Object.entries(totals).map(([c,v])=>money(v,c)+' / '+t[25]).join(' + ')+'</strong>';document.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>{stack.splice(+b.dataset.line,1);basket()});$('saving').textContent=t[29]+' · '+(current!==''&&$('current').validity.valid&&stack.length&&Object.keys(totals).every(c=>c===stackCurrency)?money(+current*12-(totals[stackCurrency]||0),stackCurrency):'—')}
$('add').onclick=()=>{let year=amountYear();if(year!==null){stack.push({name:p.name+' / '+(costChoice==='manual'?t[31]:p.plans[+costChoice].name),year,currency:cur.value});basket()}};$('current').oninput=e=>{current=e.target.value;basket()};$('base').onchange=e=>{stackCurrency=e.target.value;basket()};basket()}
let matchSeats=1, matchBudget='';
function catalog(){
let ps=candidates();
$('panel').innerHTML='<div class="panel-title"><div><small class="eyebrow">'+locale[0]+'</small><h2>'+locale[16]+'</h2></div><button id="compareNow" class="quiet">'+locale[18]+' →</button></div><p class="muted">'+catTitle(cat)+' · '+ps.length+' '+t[7]+'</p><div class="discovery-grid">'+ps.map(p=>productCard(p,1)).join('')+'</div>'+(ps.length?'':'<div class="empty-state">'+locale[14]+'</div>');
bindCards();
}
function productCard(p,seats,cur='USD'){
let plan=cheapestPlan(p,seats,cur), paid=p.plans.filter(a=>a.value>0).sort((a,b)=>a.currency===b.currency?(a.value/(a.annual?12:1)-b.value/(b.annual?12:1)):0)[0];
return '<article class="discovery-card"><div class="product-name">'+symbol(p)+'<div><b>'+esc(p.name)+'</b><small>'+catTitle(p.cat)+'</small></div></div>'+ (evidence(p)?evidenceText(p):'<p class="product-description">'+esc(tr(p.facts[51]||p.facts[53]||''))+'</p>')+'<div class="card-meta">'+(plan?'<span class="doc-tag">'+esc(planName(plan))+' · '+money(plan.year,plan.currency)+' / '+t[25]+'</span>':'')+(paid&&seats===1?'<span class="doc-tag">'+ui[13]+': '+esc(planText(paid))+'</span>':'')+'</div><div class="discovery-actions"><a href="'+link('products/'+p.slug)+'">'+locale[15]+' ↗</a><button class="quiet" data-add="'+p.slug+'" '+(picked.includes(p.slug)||picked.length>=4?'disabled':'')+'>'+(picked.includes(p.slug)?'✓ '+locale[13]:'+ '+locale[12])+'</button></div></article>'
}
function bindCards(){if($('compareNow'))$('compareNow').onclick=(event)=>{active=3;render();if(event.isTrusted&&picked.length>=2)portfolioEvent('comparison_completed')};document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{if(picked.length<4&&!picked.includes(b.dataset.add)){picked.push(b.dataset.add);choices();render()}})}
let matchCurrency='USD';
function recommend(){
$('panel').innerHTML='<div class="panel-title"><div><small class="eyebrow">✦ '+locale[1]+'</small><h2>'+ui[7]+'</h2></div><button id="compareNow" class="quiet">'+locale[18]+' →</button></div><p class="muted">'+ui[8]+'</p><div class="match-form"><div class="match-fields"><label class="field">'+locale[4]+'<input id="matchSeats" type="number" min="1" max="100000" step="1" value="'+matchSeats+'"></label><label class="field">'+ui[9]+'<select id="matchCurrency">'+['USD','EUR','GBP'].map(c=>opt(c,c,c===matchCurrency)).join('')+'</select></label><label class="field">'+locale[5].replace(' (USD)','')+'<input id="matchBudget" type="number" min="0" step=".01" value="'+esc(matchBudget)+'" placeholder="—"></label></div><button id="runMatch" class="cta">'+locale[7]+' →</button></div><div id="matchResults" aria-live="polite"></div>';
function results(event){let seats=$('matchSeats'),budget=$('matchBudget');if(!seats.validity.valid||!seats.value||!budget.validity.valid){$('matchResults').innerHTML='<p class="muted">'+t[19]+'</p>';return}
matchSeats=+seats.value;matchBudget=budget.value;matchCurrency=$('matchCurrency').value;
let rows=all.filter(p=>p.cat===cat).map(p=>({p,plan:cheapestPlan(p,matchSeats,matchCurrency)})).filter(x=>matchBudget===''||x.plan&&x.plan.year<=+matchBudget).sort((a,b)=>(a.plan?.year??Infinity)-(b.plan?.year??Infinity));
$('matchResults').innerHTML='<div class="match-heading"><h3>'+catTitle(cat)+' · '+rows.length+' '+t[7]+'</h3><p class="muted">'+ui[8]+'</p></div><div class="discovery-grid">'+rows.map(x=>productCard(x.p,matchSeats,matchCurrency)).join('')+'</div>'+(rows.length?'':'<div class="empty-state">'+ui[11]+'</div>');bindCards();if(event?.isTrusted)portfolioEvent('comparison_completed')}
$('runMatch').onclick=results;results();
}
function render(){tabs.forEach(k=>{$('tab'+k).classList.toggle('active',k===active);$('tab'+k).setAttribute('aria-pressed',String(k===active))});const ps=picked.map(s=>ids[s]);if(active===3)compare(ps);else if(active===143)catalog();else if(active===144)recommend();else costs()}
requirements();if(route==='best')$('free').checked=true;if((route==='alternatives'||route==='best')&&!requested.length)picked=candidates().slice(0,3).map(p=>p.slug);choices();render();
};boot().catch(error=>{console.error(error);});
