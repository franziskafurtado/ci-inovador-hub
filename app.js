'use strict';
const D=window.CI_DATA,P=window.CI_PRIVATE||{},view=document.getElementById('view');
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const date=x=>x?x.slice(0,10).split('-').reverse().join('/'):'A definir';
const now=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const links=ls=>ls.length?ls.map(l=>l.download ? `<a class="link" href="${e(l.url)}" download="${e(l.download)}">${e(l.title)}</a>` : l.url.startsWith("#") ? `<a class="link" href="${e(l.url)}">${e(l.title)}</a>` : `<a class="link" href="${e(l.url)}" target="_blank" rel="noopener noreferrer">${e(l.title)} ↗</a>`).join(''):'<p class="muted">Link ainda não catalogado.</p>';
const panels=ls=>`<div class="panel">${links(ls)}</div>`;
const title=(t,s)=>`<h1>${e(t)}</h1><p class="muted">${e(s)}</p>`;
const assessments=ls=>ls.map(a=>`<div class="item"><div class="date">${a[0].length === 7 ? a[0].split('-').reverse().join('/') : date(a[0])}</div><div><strong>${e(a[1])}</strong><p class="muted">${e(a[2])}</p>${a[3] ? `<small class="warn">${e(a[3])}</small>` : ''}</div></div>`).join('');
const holidays=[['12/10/2026','Feriado'],['28/10/2026','Feriado previsto no slide'],['02/11/2026','Finados'],['20/11/2026','Feriado'],['24/12/2026 a 03/01/2027','Recesso de fim de ano'],['06/02/2027 a 14/02/2027','Recesso de Carnaval']];
function home(){
  const rows = D.disc.map(d => `<tr><td><a href="#estudo/${e(d.code)}">${e(d.name)}</a></td><td>${e(d.code)}</td><td>${d.hours} h</td></tr>`).join('');
  const today = now();
  const upcoming = D.assess.filter(([deadline]) => !deadline || deadline >= today.slice(0, deadline.length));
  view.innerHTML = '<h1>Agenda acadêmica</h1><section><h2>Próximas avaliações</h2><div class="panel">'+(assessments(upcoming)||'Nenhuma avaliação futura registrada.')+'</div></section><section id="homeCalendar"></section><section><h2>Disciplinas</h2><div class="course-sheet"><table><thead><tr><th>Disciplina</th><th>Código</th><th>Carga horária</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>';
  calendar(document.getElementById('homeCalendar'));
}
function documentGroups() {
  return {
    'Arquitetura e Organização de Sistemas Digitais': [
      ['Tópico 2- MIPS Monociclo.ppsx','02-mips-monociclo.ppsx'],
      ['Tópico 4- Melhorando o Desempenho Atraves do Paralelismo.ppsx','04-paralelismo.ppsx'],
      ['06 · MIPS multiciclo — Bloco operativo','06-MIPS_Multiciclo_Bloco_Op.pptx'],
      ['07 · MIPS multiciclo — Bloco de controle','07-MIPS_Multiciclo_Bloco_Ctrl.pptx'],
      ['07 · MIPS multiciclo — Sinais de controle','07-MIPS_Multiciclo_Sinais_de_Controle.pptx'],
      ['08 · MIPS — Implementação do controle','08-MIPS-Implementacao-Ctrl.pptx'],
      ['09 · MIPS — Pipeline','09-MIPS-Pipeline.pptx']
    ],
    'Gestão': [
      ['Propriedade intelectual','https://docs.google.com/presentation/u/0/d/17mcix5qR8jVP46VkNaXda-7f2ZhQEi5f6cHsv6hptKM/mobilepresent'],
      ['Gestão do conhecimento','https://docs.google.com/presentation/d/1_A7n7JDPw0q5LpaT4uqsBdbTkzP3BUkugc9BYqWdo6g/edit?slide=id.p#slide=id.p']
    ],
    'Lógica Digital': [
      ['Aula 15 · Boas práticas em sistemas com sinais assíncronos e diferentes domínios de clock','logica-aula-15.pdf'],
      ['Trabalho final · Enunciado','logica-digital-trabalho-final.pdf'],
      ['Trabalho final · tb_tolerancias.sv','tb_tolerancias.sv']
    ],
    'Projeto Físico': [
      ['Aula 11 · Projeto físico','11_projeto-fisico.pdf'],
      ['Aula 12 · Projeto físico','12_projeto-fisico.pdf'],
      ['Laboratórios 11 e 12 · Arquivos das práticas','labs11-12-projeto-fisico.zip'],
      ['Laboratório 11 · Arquivos da prática','lab11.zip']
    ]
  };
}
function courseLinks(course) {
  const resources = [...course.links, ...(P.discipline?.[course.name] || [])];
  if (course.track === 'Gestão') resources.push({title: 'Plano de Gestão', url: '#gestao'});
  return resources;
}
function courseResources(course) {
  const subject = course.code === 'DELCPG027' ? 'Gestão' : course.name;
  const files = documentGroups()[subject] || [];
  const resources = new Map(courseLinks(course).map(link => [link.url, link]));
  for (const [label, file] of files) {
    const external = file.startsWith('https://');
    const url = external ? file : 'materiais/' + encodeURIComponent(file);
    const type = external ? 'Slides' : file.split('.').pop().toUpperCase();
    if (resources.has(url)) continue;
    const download = file.endsWith('.ppsx') ? label : '';
    resources.set(url, {url, title: download || label + ' (' + type + ')', download});
  }
  return '<h2>Links e materiais</h2>' + panels([...resources.values()]);
}
function disciplines(){view.innerHTML=title('Disciplinas','Filtre por trilha, professor ou assunto.')+'<div class="filters"><input id="q" placeholder="Pesquisar disciplina ou professor" aria-label="Pesquisar disciplina"><select id="track" aria-label="Trilha"><option value="">Todas as trilhas</option><option>Digitais</option><option>Gestão</option><option>Geral</option></select></div><div class="grid" id="results"></div>';let q=document.getElementById('q'),t=document.getElementById('track');function render(){document.getElementById('results').innerHTML=D.disc.filter(d=>(!t.value||d.track===t.value)&&norm(JSON.stringify(d)).includes(norm(q.value))).map(d=>`<article class="card"><span class="tag">${e(d.track)} ${e(d.code)} · ${d.hours} h</span><h3 style="margin-top:10px"><a href="#estudo/${e(d.code)}">${e(d.name)}</a></h3><p class="muted">${e(d.prof)}</p>${links(courseLinks(d))}</article>`).join('')||'<p>Nenhum resultado.</p>'}q.oninput=t.onchange=render;render()}
function lessonCard(ev, planning) {
  const time = ev.allDay ? 'Dia inteiro' : `${ev.start.slice(11,16)}–${ev.end <= ev.start ? 'término a confirmar' : ev.end.slice(11,16)}`;
  const name = ev.name.replace(/ \(".*"\)$/, '');
  const course = planning && !ev.allDay && D.disc.find(d =>
    norm(d.name) === norm(name) || (name === 'Verificação Formal' && d.code === 'DELCPG014'));
  const mode = ev.mode ? `<span class="class-mode ${ev.mode === 'Prática' ? 'practice' : 'theory'}">${e(ev.mode)}</span>` : '';
  const body = `<span class="event-time">${e(time)}</span><strong>${e(ev.name)}</strong>${mode}`;
  if (course) return `<a class="event-card" href="#estudo/${e(course.code)}">${body}</a>`;
  return `<article class="event-card${ev.allDay ? ' special' : ''}">${body}</article>`;
}
function calendar(target = view, planning = false){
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
 if(!weeks.includes(selected))selected=weeks.find(w=>w>=selected)||weeks.at(-1);
 target.innerHTML=(planning ? '' : target === view ? title('Calendário de aulas','Quadro semanal · Trilha Sistemas Digitais · horário de Brasília') : '<h2>Calendário de aulas</h2><p class="muted">Horário de Brasília</p>')+
 `<div class="calendar-toolbar"><div class="week-navigation"><button type="button" id="prevWeek" aria-label="Semana anterior">←</button><select id="weekSelect" aria-label="Selecionar semana">${weeks.map(w=>{const a=dateObj(w),b=addDays(a,4);return `<option value="${w}">Semana ${shortDate(a)} – ${shortDate(b)} · ${a.getUTCFullYear()}</option>`}).join('')}</select><button type="button" id="nextWeek" aria-label="Próxima semana">→</button><button type="button" id="thisWeek" class="today-button">Semana atual</button></div><input type="search" id="calendarSearch" placeholder="Filtrar disciplina ou evento" aria-label="Filtrar disciplina ou evento"></div>`+
 `<div class="week-caption" id="weekCaption"></div><div class="calendar-periods" id="calendarPeriods"></div><div class="week-board-wrap"><div class="week-board" id="weekBoard"></div></div><p class="muted calendar-footnote">“Sem evento registrado” significa que não há compromisso listado na agenda para aquele dia; não confirma ausência de aula. Consulte os canais oficiais em caso de dúvida.</p>`;
 const select=document.getElementById('weekSelect'),search=document.getElementById('calendarSearch');
 select.value=selected;
 const weekdayNames=['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira'];
 const eventMatches=(ev,q)=>!q||norm(ev.name).includes(norm(q));
 function render(){
  selected=select.value;
  const start=dateObj(selected),end=addDays(start,6),q=search.value.trim();
  document.getElementById('weekCaption').textContent=`${longDate(start)} – ${longDate(addDays(start,4))}`;
  document.getElementById('prevWeek').disabled=weeks.indexOf(selected)<=0;
  document.getElementById('nextWeek').disabled=weeks.indexOf(selected)>=weeks.length-1;
  if (planning) {
    const tasks = D.assess.filter(a => a[0].length === 10 && a[0] >= selected && a[0] <= iso(end));
    document.getElementById('plannerTasks').innerHTML = assessments(tasks) || '<p>Nenhuma entrega ou avaliação registrada nesta semana.</p>';
  }
  const matching=D.events.filter(ev=>eventMatches(ev,q));
  const periods=matching.filter(ev=>ev.allDay&&ev.end.slice(0,10)>iso(addDays(start,0))&&ev.start.slice(0,10)<=iso(end)&&ev.end.slice(0,10)>iso(addDays(dateObj(ev.start.slice(0,10)),1)));
  document.getElementById('calendarPeriods').innerHTML=periods.map(ev=>{const lastDay=addDays(dateObj(ev.end.slice(0,10)),-1);return `<div class="period-banner"><strong>${e(ev.name)}</strong><span>${date(ev.start)} – ${date(iso(lastDay))}</span></div>`}).join('');
  const weekendDeadlines=D.assess.filter(a=>a[0].length===10&&a[0]>=iso(addDays(start,5))&&a[0]<=iso(end)&&(!q||norm(a.join(' ')).includes(norm(q))));
  document.getElementById('calendarPeriods').innerHTML+=weekendDeadlines.map(a=>`<div class="period-banner"><strong>${e(a[1])} — prazo no fim de semana</strong><span>${date(a[0])}${a[3] ? ' · '+e(a[3]) : ''}</span></div>`).join('');
  let count=0;
  document.getElementById('weekBoard').innerHTML=weekdayNames.map((name,i)=>{
   const day=addDays(start,i),dayISO=iso(day),dayEvents=matching.filter(ev=>ev.start.slice(0,10)===dayISO&&!(ev.allDay&&ev.end.slice(0,10)>iso(addDays(day,1))));
   count+=dayEvents.length;
   const cards = dayEvents.map(ev => lessonCard(ev, planning)).join('');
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
function study(code) {
  const d = D.disc.find(item => item.code === code);
  if (!d) { disciplines(); return; }
  const material = window.CI_STUDY[code];
  function section(heading, entries, empty, action) {
    const items = entries.map(item => {
      const label = e(item.title);
      const content = /^https?:\/\//i.test(item.url || '') ? `<a href="${e(item.url)}" target="_blank" rel="noopener noreferrer">${label}</a>` : label;
      return `<li>${content}</li>`;
    }).join('');
    const params = new URLSearchParams({
      title: d.code+' · '+heading,
      body: d.name+' ('+d.code+')\n\n'+(heading === 'Simulados' ? 'Título e link ou questões do simulado:\n' : 'Tópico comentado em aula e contexto:\n')
    });
    return `<section class="panel study-section"><h2>${heading}</h2>${items ? '<ul>'+items+'</ul>' : '<p class="muted">'+empty+'</p>'}<a href="https://github.com/franziskafurtado/ci-inovador-hub/issues/new?${e(params)}" target="_blank" rel="noopener noreferrer">${action} pelo GitHub ↗</a></section>`;
  }
  view.innerHTML = '<a class="study-link" href="#disciplinas">← Disciplinas</a>'+title(d.name,d.code+' · '+d.hours+' h · '+d.prof)+
    (code === 'DELCPG033' ? theoryExam() : '') +
    courseResources(d) +
    (code === 'DELCPG033' ? '' : section('Tópicos de prova',material.topics,'Ainda não há tópicos de prova registrados para esta disciplina.','Sugerir tópico')) +
    (code === 'DELCPG033' && !material.quizzes.length ? '' : section('Simulados',material.quizzes,'Ainda não há simulados publicados para esta disciplina.','Enviar simulado'));
  if (code === 'DELCPG033') bindTheoryExam();
}
function management(){view.innerHTML=title('Plano de Gestão','Plano compartilhado separadamente da agenda; pode haver alterações.')+panels([...(D.gestao||[]),...(P.gestao||[])])+`<div class="filters"><input id="gq" placeholder="Pesquisar conteúdo, professor ou data" aria-label="Pesquisar plano"></div><div class="panel" id="gp"></div>`;let q=document.getElementById('gq');function render(){document.getElementById('gp').innerHTML=D.plan.filter(a=>norm(a.join(' ')+' '+date(a[0])).includes(norm(q.value))).map(a=>`<div class="item"><div class="date">${date(a[0])}</div><div><strong>${e(a[3])}</strong><p class="muted">${e(a[1])} · ${a[2]?'DELCPG'+e(a[2])+' · ':''}${e(a[4])}</p><p>${e(a[5])}</p></div></div>`).join('')}q.oninput=render;render()}
function render(){let page=location.hash.slice(1)||'inicio';document.querySelectorAll('nav a').forEach(a=>{let active=a.hash==='#'+page;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(page.startsWith('estudo/')){study(page.slice(7));return}switch(page){case'documentos':courseDocuments();break;case'planner':planner();break;case'acessos':view.innerHTML=title('Acessos rápidos','Canais acadêmicos e plataformas.')+panels([...D.access,...(P.access||[])]);break;case'disciplinas':disciplines();break;case'calendario':calendar();break;case'avaliacoes':view.innerHTML='<h1>Provas e projetos</h1>'+`<div class="panel">${assessments(D.assess)}</div>`;break;case'gestao':management();break;case'biblioteca':view.innerHTML=title('Biblioteca','Materiais técnicos e referências de mercado.')+panels([...D.resources,...D.disc.filter(d=>d.track==='Digitais').flatMap(d=>d.links)]);break;case'carreira':view.innerHTML=title('Carreira e oportunidades','Links compartilhados no curso; verificar condições e prazos.')+panels(D.career)+'<h2>TSMC DNA Internship 2027</h2><div class="panel">Taiwan, verão de 2027. Inscrição anunciada até 28/02/2027. Elegibilidade anunciada: graduação a partir do 3º ano, mestrado e doutorado. Remuneração, acomodação e transporte conforme anúncio; verificar edital.</div>';break;case'contatos':view.innerHTML=title('Coordenação','Canais institucionais informados no curso.')+'<div class="panel"><h3>João Baptista dos Santos Martins — UFSM</h3><a class="link" href="mailto:coord-esp-micro@ufsm.br">coord-esp-micro@ufsm.br</a><a class="link" href="mailto:joao-baptista.martins@ufsm.br">joao-baptista.martins@ufsm.br</a><p><strong>WhatsApp:</strong> <a href="https://wa.me/555599727189" target="_blank" rel="noopener noreferrer" aria-label="Conversar com João Baptista da UFSM no WhatsApp">+55 55 9972-7189</a></p></div>';break;default:home()}}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
const themeButton = document.getElementById('theme');
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeButton.title = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
  themeButton.setAttribute('aria-label', themeButton.title);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#2A2F38' : '#eae1f3';
}
let initialDark = false;
try { initialDark = localStorage.getItem('theme') === 'dark'; } catch {}
applyTheme(initialDark);
themeButton.onclick = () => {
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
};
render();

function menu(){
  const button=document.getElementById('menuToggle');
  const nav=document.getElementById('nav');
  function show(visible){
    nav.hidden=!visible;
    document.body.classList.toggle('menu-hidden',!visible);
    button.setAttribute('aria-expanded',String(visible));
    button.title=visible?'Ocultar menu':'Mostrar menu';
    button.setAttribute('aria-label',button.title);
  }
  try {show(localStorage.getItem('menuHidden')!=='true')} catch {show(true)}
  button.onclick=()=>{
    show(nav.hidden);
    try {localStorage.setItem('menuHidden',String(nav.hidden))} catch {}
  };
}
menu();
const portalNotice = document.getElementById('portalNotice');
try { portalNotice.open = localStorage.getItem('noticeClosed') !== 'true'; } catch {}
function updateNoticeLabel() {
  portalNotice.querySelector('summary').textContent = portalNotice.open ? 'Ocultar aviso' : 'Mostrar aviso do portal';
}
updateNoticeLabel();
portalNotice.addEventListener('toggle', () => {
  updateNoticeLabel();
  try { localStorage.setItem('noticeClosed', String(!portalNotice.open)); } catch {}
});
async function courseDocuments() {
  const repo = 'franziskafurtado/ci-inovador-hub';
  const groups = documentGroups();
  function card(subject, entries) {
    const items = entries.map(([label, file]) => {
      const external = file.startsWith('https://');
      const url = external ? file : 'materiais/' + encodeURIComponent(file);
      const format = external ? 'Slides ↗' : file.split('.').pop().toUpperCase();
      return `<a class="link" href="${e(url)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : `download="${e(file.endsWith('.ppsx') ? label : file)}"`}><span>${e(label)}</span><small>${e(format)}</small></a>`;
    });
    return `<article class="card"><h2>${e(subject)}</h2>${items.join('')}</article>`;
  }
  view.innerHTML = title('Documentos', 'Materiais enviados enquanto o Moodle estava fora do ar.') +
    `<p><a href="https://github.com/${repo}/upload/main/materiais" target="_blank" rel="noopener noreferrer">Adicionar documentos pelo GitHub ↗</a></p><div class="document-grid" id="documentList"></div><p id="documentStatus" role="status"></p>`;
  const list = document.getElementById('documentList');
  const status = document.getElementById('documentStatus');
  list.innerHTML = Object.entries(groups).map(([subject, entries]) => card(subject, entries)).join('');
  const known = new Set(Object.values(groups).flat().map(entry => entry[1]));
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/contents/materiais?ref=main`);
    if (!response.ok) throw Error();
    const files = await response.json();
    const extra = files.filter(file => file.type === 'file' && !known.has(file.name));
    if (extra.length) list.insertAdjacentHTML('beforeend', card('Outros materiais', extra.map(file => [file.name, file.name])));
  } catch {
    status.innerHTML = `Para consultar a lista completa, <a href="https://github.com/${repo}/tree/main/materiais">abra a pasta no GitHub</a>.`;
  }
}

const headerToggle = document.getElementById('headerToggle');
const portalHeader = document.getElementById('portalHeader');
function setHeaderCollapsed(collapsed) {
  portalHeader.hidden = collapsed;
  headerToggle.setAttribute('aria-expanded', String(!collapsed));
  headerToggle.title = collapsed ? 'Mostrar cabeçalho' : 'Recolher cabeçalho';
  headerToggle.setAttribute('aria-label', headerToggle.title);
}
try { setHeaderCollapsed(localStorage.getItem('headerCollapsed') === 'true'); } catch {}
headerToggle.onclick = () => {
  setHeaderCollapsed(!portalHeader.hidden);
  try { localStorage.setItem('headerCollapsed', String(portalHeader.hidden)); } catch {}
};
