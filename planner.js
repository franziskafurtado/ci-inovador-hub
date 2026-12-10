function planner() {
  view.innerHTML = '<article class="planner"><h1>Planner semanal</h1><div id="plannerWeek"></div><section class="planner-deliveries"><h2>Trabalhos e avaliações da semana</h2><div id="plannerTasks"></div></section></article><section class="panel"><h2>Lembretes de presença</h2><p>Aviso no início das aulas teóricas de Projeto Físico, Lógica Digital e Verificação enquanto o portal estiver aberto.</p><button id="attendanceToggle" type="button"></button><p id="attendanceStatus" role="status"></p></section>';
  calendar(document.getElementById('plannerWeek'), true);
  const button = document.getElementById('attendanceToggle');
  const status = document.getElementById('attendanceStatus');
  function update() {
    button.textContent = attendanceEnabled() ? 'Desativar lembretes' : 'Ativar lembretes de presença';
    if (!('Notification' in window)) {
      button.disabled = true;
      status.textContent = 'Este navegador não oferece notificações.';
    } else if (Notification.permission === 'denied') {
      status.textContent = 'Para receber avisos, permita notificações nas configurações deste site.';
    }
  }
  button.onclick = async () => {
    try {
      if (attendanceEnabled()) localStorage.removeItem('attendanceEnabled');
      else if (await Notification.requestPermission() === 'granted') localStorage.setItem('attendanceEnabled','yes');
      status.textContent = attendanceEnabled() ? 'Lembretes ativos neste navegador.' : 'Lembretes desativados.';
      update();
      remindAttendance();
    } catch { status.textContent = 'O navegador não conseguiu ativar os lembretes.'; }
  };
  update();
}

function attendanceEnabled() {
  try { return window.Notification?.permission === 'granted' && localStorage.getItem('attendanceEnabled') === 'yes'; }
  catch { return false; }
}

function remindAttendance() {
  if (!attendanceEnabled()) return;
  const time = Date.now();
  for (const lesson of window.CI_DATA.events) {
    if (lesson.mode !== 'Teórica' || !/^(Projeto Físico|Lógica Digital|Introdução à Verificação|Verificação Formal(?: e Funcional)?)$/i.test(lesson.name)) continue;
    if (time < Date.parse(lesson.start) || time >= Date.parse(lesson.end)) continue;
    const key = 'attendance:'+lesson.start+':'+lesson.name;
    try {
      if (localStorage.getItem(key)) continue;
      const sheet = lesson.name === 'Introdução à Verificação'
        && window.CI_DATA.disc.find(d => d.code === 'DELCPG033')?.links.find(link => link.title === 'Controle de presença')?.url;
      const notice = new Notification(lesson.name, {
        body: sheet ? 'Clique para abrir a planilha de presença.' : 'Aula teórica · Lembre de marcar presença.',
        tag: key
      });
      if (sheet) notice.onclick = () => {
        window.focus();
        window.location.assign(sheet);
        notice.close();
      };
      localStorage.setItem(key,'yes');
    } catch {
      const status = document.getElementById('attendanceStatus');
      if (status) status.textContent = 'Este navegador não conseguiu exibir o aviso de presença.';
    }
  }
}
setInterval(remindAttendance, 15000);
window.addEventListener('pageshow', remindAttendance);
document.addEventListener('visibilitychange', remindAttendance);
