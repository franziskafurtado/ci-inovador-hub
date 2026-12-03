'use strict';
const D=window.CI_DATA,P=window.CI_PRIVATE||{},view=document.getElementById('view');
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const date=x=>x?x.slice(0,10).split('-').reverse().join('/'):'A definir';
const now=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const links=ls=>ls.length?ls.map(l=>`<a class="link" href="${e(l.url)}" target="_blank" rel="noopener noreferrer">${e(l.title)} ↗</a>`).join(''):'<p class="muted">Link ainda não catalogado.</p>';
const panels=ls=>`<div class="panel">${links(ls)}</div>`;
const title=(t,s)=>`<h1>${e(t)}</h1><p class="muted">${e(s)}</p>`;
const assessments=ls=>ls.map(a=>`<div class="item"><div class="date">${date(a[0])}</div><div><strong>${e(a[1])}</strong><p class="muted">${e(a[2])}</p><small class="warn">${e(a[3])}</small></div></div>`).join('');
const holidays=[['12/10/2026','Feriado'],['28/10/2026','Feriado previsto no slide'],['02/11/2026','Finados'],['20/11/2026','Feriado'],['23/12/2026 a 04/01/2027','Recesso de fim de ano'],['06/02/2027 a 14/02/2027','Recesso de Carnaval']];
const tiles=[['acessos','Acessos rápidos','Portal UFSM, Moodle e Socrative'],['disciplinas','Disciplinas','Materiais por professor e trilha'],['calendario','Calendário','Quadro semanal de segunda a sexta'],['avaliacoes','Provas e projetos','Datas e pendências'],['gestao','Plano de Gestão','Conteúdo de outubro a março'],['biblioteca','Biblioteca','Referências técnicas e inovação'],['carreira','Carreira','Vagas, estágios e startups'],['contatos','Coordenação','Canais institucionais']];
function home(){view.innerHTML='<p class="home-intro muted">CI INOVADOR · Trilha de Digitais e Gestão</p>'+`<div class="grid">${tiles.map(t=>`<a class="card tile" href="#${t[0]}"><strong>${e(t[1])}</strong><small>${e(t[2])}</small></a>`).join('')}</div><h2>Próximas avaliações registradas</h2><div class="panel">${assessments(D.assess.filter(a=>a[0]>=now()))||'<p>Nenhuma avaliação futura registrada. Consulte o calendário completo.</p>'}</div><h2>Datas que precisam de confirmação</h2><div class="panel">A prova de Projeto Físico em 23/12 coincide com o início do recesso previsto. O projeto de Lógica Digital em 19/12 pode ser adiado. O plano de Gestão e a agenda de aulas divergem em alguns horários. <a href="#calendario">Consultar calendário</a>.</div>`}
function disciplines(){view.innerHTML=title('Disciplinas','Filtre por trilha, professor ou assunto.')+'<div class="filters"><input id="q" placeholder="Pesquisar disciplina ou professor" aria-label="Pesquisar disciplina"><select id="track" aria-label="Trilha"><option value="">Todas as trilhas</option><option>Digitais</option><option>Gestão</option></select></div><div class="grid" id="results"></div>';let q=document.getElementById('q'),t=document.getElementById('track');function render(){document.getElementById('results').innerHTML=D.disc.filter(d=>(!t.value||d.track===t.value)&&norm(JSON.stringify(d)).includes(norm(q.value))).map(d=>`<article class="card"><span class="tag">${e(d.track)} ${e(d.code||'')}</span><h3 style="margin-top:10px">${e(d.name)}</h3><p class="muted">${e(d.prof)}</p>${links([...d.links,...(P.discipline?.[d.name]||[])])}</article>`).join('')||'<p>Nenhum resultado.</p>'}q.oninput=t.onchange=render;render()}
function calendar(){
 const dateObj=s=>new Date(`${s}T00:00:00Z`);
 const iso=d=>`${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`;
 const addDays=(d,n)=>{const x=new Date(d);x.setUTCDate(x.getUTCDate()+n);return x};
 const weekStart=s=>{const d=dateObj(s);d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d};
 const shortDate=d=>new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',timeZone:'UTC'}).format(d).replace('.','');
 const longDate=d=>new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'long',year:'numeric',timeZone:'UTC'}).format(d);
 const minDate=D.events.map(x=>x.start.slice(0,10)).sort()[0];
 const maxDate=D.events.map(x=>x.start.slice(0,10)).sort().at(-1);
 const first=weekStart(minDate),last=weekStart(maxDate),weeks=[];
 for(let d=new Date(first);d<=last;d=addDays(d,7))weeks.push(iso(d));
 let selected=iso(weekStart(now()));
 if(!weeks.includes(selected))selected=weeks.find(w=>w>=selected)||weeks[0];
 view.innerHTML=title('Calendário de aulas','Quadro semanal · eventos da agenda compartilhada pelos estudantes · horário de Brasília')+
 `<div class="calendar-summary panel"><div><strong>Como ler o quadro</strong><p class="muted">Cada coluna representa um dia útil, de segunda a sexta-feira. Os cartões mostram a disciplina e o horário registrado na agenda.</p></div><div class="calendar-legend"><span><i class="legend-dot"></i>Aula ou atividade</span><span><i class="legend-dot special"></i>Feriado ou recesso</span></div></div>`+
 `<div class="calendar-toolbar"><div class="week-navigation"><button type="button" id="prevWeek" aria-label="Semana anterior">←</button><select id="weekSelect" aria-label="Selecionar semana">${weeks.map(w=>{const a=dateObj(w),b=addDays(a,4);return `<option value="${w}">Semana ${shortDate(a)} – ${shortDate(b)} · ${a.getUTCFullYear()}</option>`}).join('')}</select><button type="button" id="nextWeek" aria-label="Próxima semana">→</button><button type="button" id="thisWeek" class="today-button">Semana atual</button></div><input type="search" id="calendarSearch" placeholder="Filtrar disciplina ou evento" aria-label="Filtrar disciplina ou evento"></div>`+
 `<div class="week-caption" id="weekCaption"></div><div class="calendar-periods" id="calendarPeriods"></div><div class="week-board-wrap"><div class="week-board" id="weekBoard"></div></div><p class="muted calendar-footnote">“Sem evento registrado” significa que não há compromisso listado na agenda para aquele dia; não confirma ausência de aula. Consulte os canais oficiais em caso de dúvida.</p>`;
 const select=document.getElementById('weekSelect'),search=document.getElementById('calendarSearch');
 select.value=selected;
 const weekdayNames=['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira'];
 const eventMatches=(ev,q)=>!q||norm(ev.name).includes(norm(q));
 const isSpecial=ev=>ev.allDay||/feriado|recesso|sem aulas/i.test(ev.name);
 function render(){
  selected=select.value;
  const start=dateObj(selected),end=addDays(start,6),q=search.value.trim();
  document.getElementById('weekCaption').textContent=`${longDate(start)} – ${longDate(addDays(start,4))}`;
  document.getElementById('prevWeek').disabled=weeks.indexOf(selected)<=0;
  document.getElementById('nextWeek').disabled=weeks.indexOf(selected)>=weeks.length-1;
  const matching=D.events.filter(ev=>eventMatches(ev,q));
  const periods=matching.filter(ev=>ev.allDay&&ev.end.slice(0,10)>iso(addDays(start,0))&&ev.start.slice(0,10)<=iso(end)&&ev.end.slice(0,10)>iso(addDays(dateObj(ev.start.slice(0,10)),1)));
  document.getElementById('calendarPeriods').innerHTML=periods.map(ev=>{const lastDay=addDays(dateObj(ev.end.slice(0,10)),-1);return `<div class="period-banner"><strong>${e(ev.name)}</strong><span>${date(ev.start)} – ${date(iso(lastDay))}</span></div>`}).join('');
  const weekendDeadlines=D.assess.filter(a=>a[0]>=iso(addDays(start,5))&&a[0]<=iso(end)&&(!q||norm(a.join(' ')).includes(norm(q))));
  document.getElementById('calendarPeriods').innerHTML+=weekendDeadlines.map(a=>`<div class="period-banner"><strong>${e(a[1])} — prazo no fim de semana</strong><span>${date(a[0])} · ${e(a[3])}</span></div>`).join('');
  let count=0;
  document.getElementById('weekBoard').innerHTML=weekdayNames.map((name,i)=>{
   const day=addDays(start,i),dayISO=iso(day),dayEvents=matching.filter(ev=>ev.start.slice(0,10)===dayISO&&!(ev.allDay&&ev.end.slice(0,10)>iso(addDays(day,1))));
   count+=dayEvents.length;
   const cards=dayEvents.map(ev=>{const special=isSpecial(ev);const time=ev.allDay?'Dia inteiro':`${ev.start.slice(11,16)}–${ev.end.slice(11,16)}`;return `<article class="event-card${special?' special':''}"><span class="event-time">${e(time)}</span><strong>${e(ev.name)}</strong>${special?'<span class="event-kind">Feriado / sem aula</span>':''}</article>`}).join('');
   return `<section class="week-day"><div class="day-heading"><span>${name}</span><strong>${String(day.getUTCDate()).padStart(2,'0')}</strong><small>${new Intl.DateTimeFormat('pt-BR',{month:'short',timeZone:'UTC'}).format(day).replace('.','')}</small></div><div class="day-events">${cards||'<p class="day-empty">Sem evento registrado</p>'}</div></section>`;
  }).join('');
  const periodCount=periods.length;
  document.getElementById('weekCaption').textContent+=` · ${count+periodCount} evento(s) registrado(s)`;
 }
 document.getElementById('prevWeek').onclick=()=>{const i=weeks.indexOf(select.value);if(i>0){select.value=weeks[i-1];render()}};
 document.getElementById('nextWeek').onclick=()=>{const i=weeks.indexOf(select.value);if(i<weeks.length-1){select.value=weeks[i+1];render()}};
 document.getElementById('thisWeek').onclick=()=>{const todayWeek=iso(weekStart(now()));if(weeks.includes(todayWeek))select.value=todayWeek;render()};
 select.onchange=render;search.oninput=render;render();
}
function management(){view.innerHTML=title('Plano de Gestão','Plano compartilhado separadamente da agenda; pode haver alterações.')+panels([...(D.gestao||[]),...(P.gestao||[])])+`<div class="filters"><input id="gq" placeholder="Pesquisar conteúdo, professor ou data" aria-label="Pesquisar plano"></div><div class="panel" id="gp"></div>`;let q=document.getElementById('gq');function render(){document.getElementById('gp').innerHTML=D.plan.filter(a=>norm(a.join(' ')+' '+date(a[0])).includes(norm(q.value))).map(a=>`<div class="item"><div class="date">${date(a[0])}</div><div><strong>${e(a[3])}</strong><p class="muted">${e(a[1])} · ${a[2]?'DELCPG'+e(a[2])+' · ':''}${e(a[4])}</p><p>${e(a[5])}</p></div></div>`).join('')}q.oninput=render;render()}
function render(){let page=location.hash.slice(1)||'inicio';document.querySelectorAll('nav a').forEach(a=>{let active=a.hash==='#'+page;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});switch(page){case'acessos':view.innerHTML=title('Acessos rápidos','Canais acadêmicos e plataformas.')+panels([...D.access,...(P.access||[])]);break;case'disciplinas':disciplines();break;case'calendario':calendar();break;case'avaliacoes':view.innerHTML=title('Provas e projetos','Datas informadas pelos estudantes; confirmar nos canais oficiais.')+`<div class="panel">${assessments(D.assess)}</div>`;break;case'gestao':management();break;case'biblioteca':view.innerHTML=title('Biblioteca','Materiais técnicos e referências de mercado.')+panels([...D.resources,...D.disc.filter(d=>d.track==='Digitais').flatMap(d=>d.links)]);break;case'carreira':view.innerHTML=title('Carreira e oportunidades','Links compartilhados no curso; verificar condições e prazos.')+panels(D.career)+'<h2>TSMC DNA Internship 2027</h2><div class="panel">Taiwan, verão de 2027. Inscrição anunciada até 28/02/2027. Elegibilidade anunciada: graduação a partir do 3º ano, mestrado e doutorado. Remuneração, acomodação e transporte conforme anúncio; verificar edital.</div>';break;case'contatos':view.innerHTML=title('Coordenação','Canais institucionais informados no curso.')+'<div class="panel"><h3>João Baptista dos Santos Martins — UFSM</h3><a class="link" href="mailto:coord-esp-micro@ufsm.br">coord-esp-micro@ufsm.br</a><a class="link" href="mailto:joao-baptista.martins@ufsm.br">joao-baptista.martins@ufsm.br</a><p><strong>WhatsApp:</strong> +55 55 9972-7189</p></div>';break;default:home()}}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});document.getElementById('theme').onclick=()=>{document.body.classList.toggle('dark');try{localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')}catch{}};try{if(localStorage.getItem('theme')==='dark')document.body.classList.add('dark')}catch{}render();
