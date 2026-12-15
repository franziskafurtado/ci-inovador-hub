function planner() {
  view.innerHTML = '<article class="planner"><h1>Planner semanal</h1><div id="plannerWeek"></div><section class="planner-deliveries"><h2>Trabalhos e avaliações da semana</h2><div id="plannerTasks"></div></section></article><section class="panel"><h2>Lembretes de presença</h2><p>Aviso no início das aulas teóricas de Projeto Físico, Lógica Digital e Verificação enquanto o portal estiver aberto.</p><button id="attendanceToggle" type="button"></button><button id="attendanceTest" type="button">Testar notificação</button><p id="attendanceStatus" role="status"></p></section>';
  calendar(document.getElementById('plannerWeek'), true);
  const button = document.getElementById('attendanceToggle');
  const status = document.getElementById('attendanceStatus');
  function update() {
    button.textContent = attendanceEnabled() ? 'Desativar lembretes' : 'Ativar lembretes de presença';
    if (!attendanceEnabled()) status.textContent = 'Lembretes desativados neste navegador.';
    else if (window.Notification?.permission === 'granted') status.textContent = 'Lembretes ativos no portal e no navegador.';
    else status.textContent = 'Avisos ativos dentro do portal. Para receber notificações do sistema, permita notificações nas configurações do site.';
  }
  button.onclick = async () => {
    const enable = !attendanceEnabled();
    try {
      localStorage.setItem('attendanceEnabled', enable ? 'yes' : 'no');
      if (enable && window.Notification?.permission === 'default') await Notification.requestPermission();
      update();
      remindAttendance();
    } catch { status.textContent = 'Confira as permissões de armazenamento e notificações do site.'; }
  };
  document.getElementById('attendanceTest').onclick = async () => {
    try {
      if (window.Notification?.permission === 'default') await Notification.requestPermission();
      await sendAttendance('Teste de presença', 'attendance-test', true);
      status.textContent = 'Teste enviado. Se o aviso não aparecer, confira as notificações do navegador no sistema.';
    } catch { status.textContent = 'O navegador não exibiu o teste. Verifique a permissão de notificações deste site.'; }
  };
  update();
}

function attendanceEnabled() {
  try { return localStorage.getItem('attendanceEnabled') === 'yes'; }
  catch { return false; }
}

function attendanceSheet() {
  return window.CI_DATA.disc.find(d => d.code === 'DELCPG033').links.find(link => link.title === 'Controle de presença').url;
}

async function sendAttendance(title, tag, verification) {
  if (window.Notification?.permission !== 'granted') throw Error('Permissão indisponível');
  const options = {
    body: verification ? 'Toque para abrir a planilha de presença.' : 'Aula teórica · Lembre de marcar presença.',
    tag, data: {url: verification ? attendanceSheet() : new URL('#planner', location.href).href}
  };
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('./attendance-worker.js');
      if (!registration.active) await navigator.serviceWorker.ready;
      await registration.showNotification(title, options);
      return;
    } catch { /* Tenta a API da página em navegadores sem suporte ao worker. */ }
  }
  const notice = new Notification(title, options);
  notice.onclick = () => {
    window.open(options.data.url, '_blank', 'noopener');
    notice.close();
  };
}

const notified = new Set();
async function remindAttendance() {
  const banner = document.getElementById('attendanceBanner');
  const now = Date.now();
  const lesson = attendanceEnabled() && window.CI_DATA.events.find(ev =>
    ev.mode === 'Teórica' && /^(Projeto Físico|Lógica Digital|Introdução à Verificação|Verificação Formal(?: e Funcional)?)$/i.test(ev.name)
    && Date.parse(ev.start) <= now && now < Date.parse(ev.end));
  if (!lesson) {
    banner.hidden = true;
    return;
  }
  const key = 'attendance:' + lesson.start + ':' + lesson.name;
  const verification = lesson.name.includes('Verificação');
  if (banner.dataset.lesson !== key) {
    banner.dataset.lesson = key;
    banner.textContent = lesson.name + ' · Lembre de marcar presença. ';
    if (verification) {
      const link = document.createElement('a');
      link.href = attendanceSheet();
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Abrir planilha de presença';
      banner.append(link);
    }
    const close = document.createElement('button');
    close.textContent = 'Dispensar';
    close.onclick = () => { banner.dataset.dismissed = key; banner.hidden = true; };
    banner.append(close);
  }
  banner.hidden = banner.dataset.dismissed === key;
  if (window.Notification?.permission !== 'granted' || notified.has(key) || localStorage.getItem(key)) return;
  notified.add(key);
  try {
    await sendAttendance(lesson.name, key, verification);
    localStorage.setItem(key,'yes');
  } catch {
    const status = document.getElementById('attendanceStatus');
    if (status) status.textContent = 'O aviso de presença está disponível dentro do portal. Confira as permissões do navegador.';
  }
}
setInterval(remindAttendance, 15000);
window.addEventListener('pageshow', remindAttendance);
window.addEventListener('focus', remindAttendance);
document.addEventListener('visibilitychange', remindAttendance);