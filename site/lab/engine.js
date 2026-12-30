'use strict';
const by=id=>document.getElementById(id), es=document.documentElement.lang==='es', l=(en,sp)=>es?sp:en, base=es?'/':'/en/';
const fmt=v=>v.toLocaleString(es?'es-ES':'en-US',{maximumFractionDigits:4}), cash=v=>'$'+(Math.abs(v)<0.01&&v!==0?v.toPrecision(3):fmt(Math.round(v*100)/100));
const names=l('Software finder|AI plans|Return on investment|Overlap audit|Automation|Build a stack|Ownership cost|API tokens|Migration|Weighted matrix','Buscar software|Planes de IA|Rentabilidad|Duplicidades|Automatización|Crear conjunto|Coste total|Tokens API|Migración|Matriz ponderada').split('|');
const keys=['finder','ai','roi','overlap','automation','stack','tco','api','migration','matrix'];
let index=Math.max(0,keys.indexOf(location.hash.slice(1))),db,rows=[],fileKey;
const form=by('inputs'),out=by('output'),msg=by('notice');
const entry=(key,label,value,options,max=1e8,step='any')=>{let tag=document.createElement('label'),el=document.createElement(options?'select':'input');tag.textContent=label;el.name=key;if(options){for(const [v,s] of options)el.add(new Option(s,v))}else{el.type='number';el.min=0;el.max=max;el.step=step;el.required=true}el.value=value;tag.append(el);form.append(tag);return el};
const num=(k,a,b,v,max,step)=>entry(k,l(a,b),v,null,max,step);
const seats=()=>{num('n','People','Personas',5,100000,1).min=1};
const rate=()=>num('rate','Hourly cost ($)','Coste por hora ($)',30);
const budget=()=>num('budget','Monthly ceiling ($)','Presupuesto mensual ($)',100);
const hourly=()=>num('hours','Hours saved / month','Horas ahorradas al mes',12);
const list=()=>[['',l('Skip','Omitir')],...db.products.map(p=>[p.slug,p.name])];
const criteria=l(['Task fit','Privacy','Export','Cost fit'],['Utilidad','Privacidad','Exportación','Coste']);
function setup(){
 form.replaceChildren();msg.textContent='';fileKey='sc-lab-1-'+keys[index];by('heading').textContent=names[index];
 [...by('tools').children].forEach((el,i)=>el.setAttribute('aria-pressed',i===index));
 const product=(i,v='')=>entry('p'+i,l('Product ','Producto ')+(i+1),v,list());
 switch(index){
 case 0:case 1:
 if(!index)entry('category',l('Category','Categoría'),'crm',db.cats.map((c,i)=>[c,db.langs[es?'es':'en'][67+i]]));
 seats();budget();entry('need',l('Evidence to inspect','Información a revisar'),54,[51,53,54,56,58,59,63,64].map(k=>[k,db.langs[es?'es':'en'][k]]));entry('billing',l('Commitment','Compromiso'),'any',[['any',l('Allow annual billing','Admitir pago anual')],['monthly',l('Monthly only','Solo mensual')]]);break;
 case 2:num('monthly','Monthly fee ($)','Cuota mensual ($)',120);num('setup','Setup & training ($)','Implantación y formación ($)',600);hourly();rate();num('capture','Realized savings (%)','Ahorro realizable (%)',75,100);break;
 case 3:case 5:
 if(index===5){seats();budget()}
 for(let i=0;i<5;i++){product(i,(index===3?['asana','clickup']:['chatgpt','trello','todoist'])[i]);if(index===3)num('bill'+i,'Total bill / month ($)','Factura mensual ($)',i<2?60:0)}
 break;
 case 4:num('runs','Completed workflows / month','Flujos completados al mes',500,1e7,1);num('retry','Extra complete runs (%)','Repeticiones completas (%)',10,100);
 for(let [i,label] of ['Make · '+l('credits','créditos'),'Zapier · '+l('tasks','tareas'),'n8n · '+l('executions','ejecuciones')].entries()){entry('units'+i,label+l(' per run',' por flujo'),[4,3,1][i]);entry('cap'+i,label+l(' included',' incluidas/os'),[2000,1500,500][i]);entry('quote'+i,l('Quoted monthly $ · ','Oferta mensual $ · ')+label.split(' ')[0],0)}break;
 case 6:num('monthly','Team fee / month ($)','Cuota mensual total ($)',100);num('setup','Setup & training ($)','Implantación y formación ($)',650);num('support','Annual support ($)','Soporte anual ($)',240);num('growth','Annual fee increase (%)','Subida anual (%)',5,100);num('exit','Exit ($)','Salida ($)',300);break;
 case 7:entry('model',l('Standard text · USD','Texto estándar · USD'),0,['gpt-6-luna','gpt-6.1-terra','gpt-6.2-sol','gpt-6.3-astra'].map((m,i)=>[i,m]));num('runs','Identical calls','Llamadas idénticas',1000,1e7,1);num('input','Input per call incl. cached','Entrada total por llamada',10000,1e7,1);num('cached','Of which cached','En caché de esa entrada',2000,1e7,1);num('output','Billed output per call','Salida facturada por llamada',1000,1e7,1);num('extras','Other charges across all calls ($)','Otros cargos totales ($)',0);break;
 case 8:num('records','Records','Registros',24000,1e8,1);num('speed','Records per person-hour','Registros por hora y persona',300).min=1;num('test','Mapping & validation hours','Horas de mapeo y validación',24);num('capacity','Team hours available / week','Horas de equipo por semana',30).min=1;rate();num('overlap','Parallel licenses / month ($)','Licencias paralelas al mes ($)',90);num('buffer','Rework reserve (%)','Reserva para ajustes (%)',20,100);break;
 case 9:criteria.forEach((s,j)=>entry('w'+j,s+' · '+l('weight','peso'),[40,30,20,10][j],null,100));for(let i=0;i<5;i++){product(i,['chatgpt','claude'][i]);for(const [j,c] of criteria.entries())entry('score'+i+j,(i+1)+' · '+c,'',[['','—'],...[0,1,2,3,4,5].map(x=>[x,x])])}break;
 }
 by('hint').textContent=by('notes').children[index].querySelector('p').textContent;calculate()
}
function calculate(){
 out.replaceChildren();rows=[];msg.textContent='';
 const d=Object.fromEntries(new FormData(form)),v=Object.fromEntries(Object.entries(d).map(([k,a])=>[k,+a]));
 const line=(s,tag='p')=>{const el=document.createElement(tag);el.textContent=s;out.append(el);return el};
 const warn=()=>line(l('Check the values in the highlighted fields.','Revisa los valores de los campos marcados.'));
 if(!form.checkValidity())return warn();
 const result=(label,value,scale=0,display=cash)=>{rows.push([label,value]);let el=line(label,'div');el.className='row';let b=document.createElement('b');b.textContent=typeof value==='number'?display(value):value;el.append(b);if(scale){const bar=line('','div');bar.className='bar'+(value<0?' negative':'');bar.style.width=Math.min(100,100*Math.abs(value/scale))+'%'}};
 const group=[0,1,2,3,4].map(i=>db.products.find(p=>p.slug===d['p'+i]));
 if([3,5,9].includes(index)){const n=group.filter(Boolean).length;if(n<(index===5?1:2)||new Set(group.filter(Boolean)).size!==n)return line(l('Select distinct products. Two are needed for a comparison.','Selecciona productos distintos. Para comparar hacen falta dos.'))}
 const offers=p=>p.plans.filter(a=>a.currency==='USD'&&v.n>=(a.min||1)&&v.n<=(a.max||Infinity)&&(!a.annual||d.billing!=='monthly')).map(a=>({a,cost:a.value*(a.team?1:v.n)/(a.annual?12:1)})).sort((a,b)=>a.cost-b.cost);
 const profile=p=>{const a=line(p.name+' ↗','a');a.href=base+'products/'+p.slug+'/'};
 const missing=l('Quote required','Consultar precio');
 switch(index){
 case 0:case 1:{
 const pool=db.products.filter(p=>p.cat===(index?'ai':d.category));
 const matches=pool.filter(p=>p.facts[d.need]&&offers(p)[0]?.cost<=v.budget).sort((a,b)=>offers(a)[0].cost-offers(b)[0].cost);
 line(matches.length+' / '+pool.length+' '+l('candidates to verify','opciones a verificar'),'h3');
 for(let p of matches){let {a,cost}=offers(p)[0];profile(p);result(a.name+(a.annual?l(' · annual ÷ 12',' · anual ÷ 12'):l(' · monthly',' · mensual')),cost);line(p.facts[d.need]);line(p.reviewed,'small');line('','hr')}
 if(!matches.length)line(l('Try a higher budget or another evidence field.','Prueba otro presupuesto o criterio.'));break}
 case 2:{let gain=v.hours*v.rate*v.capture/100,cost=v.setup+12*v.monthly,net=gain-v.monthly;
 result(l('Year one net','Neto del primer año'),12*net-v.setup);result('ROI',cost?fmt(100*(12*gain-cost)/cost)+'%':'—');result(l('Payback · months','Recuperación · meses'),net>0?fmt(v.setup/net):l('No positive margin','Sin margen positivo'));result(l('Break-even hours / month, year 1','Horas al mes para el equilibrio, año 1'),v.rate*v.capture?fmt(cost*100/(12*v.rate*v.capture)):'—');
 for(let k of [.75,1,1.25])result(fmt(k*v.hours)+' h × 12',12*gain*k-cost,Math.max(cost,15*gain));break}
 case 3:{let total=0,saving=0,groups={};group.forEach((p,i)=>{if(p){total+=v['bill'+i];(groups[p.cat]??=[]).push([p.name,v['bill'+i]])}});for(let g of Object.values(groups))if(g.length>1){let s=Math.min(...g.map(x=>x[1]));saving+=s;result(g.map(x=>x[0]).join(' + '),12*s)}
 result(l('Current annual bill','Factura anual'),total*12);result(l('Annual savings scenario','Posible ahorro anual'),saving*12);break}
 case 4: ['Make','Zapier','n8n'].forEach((p,i)=>{const u=Math.ceil(v.runs*(100+v.retry)*v['units'+i]/100),cap=v['cap'+i];result(p+' · '+l('volume','volumen'),u,Math.max(u,cap),fmt);result(l('Above allowance','Exceso'),Math.max(0,u-cap),0,fmt);result(p,u>cap||!v['quote'+i]?missing:v['quote'+i])});break;
 case 5:{let total=0,unknown=false;for(let p of group.filter(Boolean)){let a=offers(p)[0];profile(p);if(!a)unknown=true;else total+=a.cost;result(a?a.a.name+(a.a.annual?l(' · annual ÷ 12',' · anual ÷ 12'):''):p.name,a?a.cost:missing)}result(l('Known monthly subtotal','Subtotal mensual conocido'),total);if(!unknown){result(l('Annual equivalent','Equivalente anual'),total*12);result(l('Budget left / month','Saldo mensual'),v.budget-total)}else line(missing);break}
 case 6:{let sum=v.setup+v.exit,vals=[];for(let i=0;i<5;i++){sum+=v.support+12*v.monthly*(1+v.growth/100)**i;vals.push(sum)}for(let i of [1,3,5])result(i+l(' yr',' años'),vals[i-1],vals[4]);break}
 case 7:{if(v.cached>v.input)return line(l('Cached tokens exceed input.','La caché supera la entrada.'));let [a,b,c]=[[.1,.01,.5],[1,.05,5],[2,.1,10],[8,.4,40]][v.model],long=v.input>272000;if(long){a*=2;b*=2;c*=1.5}let scale=v.runs/1e6,x=(v.input-v.cached)*a*scale,y=v.cached*b*scale,z=v.output*c*scale;line((long?'Long':'Short')+' · $/1M · '+[a,b,c].join(' / '));result(l('Uncached','Sin caché'),x);result(l('Cached','Caché'),y);result(l('Output','Salida'),z);result('Total',x+y+z+v.extras);break}
 case 8:{let h=(v.records/v.speed+v.test)*(1+v.buffer/100),w=Math.ceil(h/v.capacity);result(l('Hours','Horas'),h,0,fmt);result(l('Weeks','Semanas'),w,0,fmt);result(l('Labor','Trabajo'),h*v.rate);result(l('Total incl. parallel licenses','Total con licencias paralelas'),h*v.rate+Math.ceil(w*12/52)*v.overlap);break}
 case 9:{let sum=v.w0+v.w1+v.w2+v.w3;if(!sum)return line(l('Assign a positive weight.','Asigna algún peso positivo.'));group.forEach((p,i)=>{if(!p)return;let score=0,unknown=false;criteria.forEach((_,j)=>{if(v['w'+j]&&!d['score'+i+j])unknown=true;score+=v['w'+j]*v['score'+i+j]});result(p.name,unknown?l('Missing scores','Faltan notas'):score*20/sum,unknown?0:100,fmt)});break}
 }
}
function report(action){
 if(action==='reset')return setup();
 if(action==='remove'){localStorage.removeItem(fileKey);msg.textContent=l('Saved copy deleted.','Copia eliminada.');return}
 if(action==='load'){const data=JSON.parse(localStorage.getItem(fileKey)||'null');if(!data){msg.textContent=l('No saved copy.','Sin copia guardada.');return}for(let field of form.elements)if(Object.hasOwn(data,field.name))field.value=data[field.name];calculate();return}
 if(!rows.length||!form.reportValidity()){msg.textContent=l('Complete the inputs first.','Completa los datos.');return}
 if(action==='save'){localStorage.setItem(fileKey,JSON.stringify(Object.fromEntries(new FormData(form))));msg.textContent=l('Saved in this browser.','Guardado en este navegador.');return}
 if(action==='print')return window.print();
 const csv=[[names[index],'USD'],...Array.from(form.elements,e=>[e.parentNode.firstChild.textContent,e.selectedOptions?.[0]?.text??e.value]),...rows].map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');
 let el=document.createElement('a');el.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));el.download=keys[index]+'.csv';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}
by('mode').onclick=()=>{const r=document.documentElement;r.dataset.mode=r.dataset.mode==='night'?'day':'night';by('mode').setAttribute('aria-pressed',r.dataset.mode==='night')};
form.oninput=calculate;form.onsubmit=e=>e.preventDefault();
fetch('/catalog.json').then(r=>r.json()).then(async data=>{
 db=data;
 if(es){const t=await fetch('/i18n-facts.json').then(r=>r.json());for(const p of db.products){for(let k in p.facts)p.facts[k]=t.values[p.facts[k]]?.[0]||p.facts[k];for(let a of p.plans)a.name=t.plans[a.name]?.[0]||a.name}}
 names.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{index=i;history.replaceState(null,'','#'+keys[i]);setup();by('panel').scrollIntoView()};by('tools').append(b)});
 for(let b of document.querySelectorAll('[data-action]'))b.onclick=()=>{try{report(b.dataset.action)}catch{msg.textContent=l('Browser storage or export unavailable.','No se puede guardar o exportar.')}};
 setup();by('panel').hidden=false;
 try{
 const get=k=>JSON.parse(localStorage.getItem(k)||'[]');
 const show=()=>{
  by('track').setAttribute('aria-pressed',localStorage.getItem('sc-optin')==='yes');
  const box=by('bookmarks');box.replaceChildren();
  for(const [key,title] of [['sc-stars',l('Favorites','Favoritos')],['sc-visits',l('Recently viewed','Vistos recientemente')]]){
   const group=get(key).map(id=>db.products.find(p=>p.slug===id)).filter(Boolean);
   if(!group.length)continue;
   const h=document.createElement('h3');h.textContent=title;box.append(h);
   for(const p of group){const a=document.createElement('a');a.textContent=p.name+' ↗';a.href=base+'products/'+p.slug+'/';box.append(a,document.createTextNode('  '))}
   if(key==='sc-stars')for(const c of db.cats){const picks=group.filter(p=>p.cat===c).slice(0,4);if(picks.length<2)continue;
    const link=document.createElement('a');link.textContent=l('Compare ','Comparar ')+picks.map(p=>p.name).join(' + ');link.href=base+c+'/?products='+picks.map(p=>p.slug).join(',');box.append(document.createElement('br'),link)}
  }
 };
 db.products.forEach(p=>by('choice').add(new Option(p.name,p.slug)));
 by('favorite').onclick=()=>{localStorage.setItem('sc-stars',JSON.stringify([...new Set([...get('sc-stars'),by('choice').value])]));show()};
 by('track').onclick=()=>{if(localStorage.getItem('sc-optin')==='yes'){localStorage.removeItem('sc-optin');localStorage.removeItem('sc-visits')}else localStorage.setItem('sc-optin','yes');show()};
 by('clear').onclick=()=>{for(const k of ['sc-stars','sc-visits','sc-optin'])localStorage.removeItem(k);show()};
 show();by('shelf').hidden=false
 }catch{}
 if(['shelf','study','billing','method'].includes(location.hash.slice(1)))by(location.hash.slice(1)).scrollIntoView()
}).catch(()=>{by('tools').textContent=l('Catalog unavailable. Formulas and test data are below.','Catálogo no disponible. Consulta las fórmulas y los datos más abajo.')})
