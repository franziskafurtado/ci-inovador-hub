'use strict';

const theoryFiles = {
  'Notas de aula': {
    na01: '01 · Apresentação da disciplina',
    na02: '02 · Conceitos básicos',
    na03: '03 · Verificação formal',
    na04: '04 · Verificação funcional',
    na05: '05 · Tipos de testbench',
    na06: '06 · Estratégias de testbench',
    na07: '07 · Assertions',
    na08: '08 · Cobertura',
    na09: '09 · Cobertura funcional em SystemVerilog'
  },
  'Guia e exercícios resolvidos': {
    sva: 'Operadores de assertions em SystemVerilog',
    'exercicios-8p': 'Exercícios resolvidos · 8 páginas',
    'exercicios-6p': 'Exercícios resolvidos · 6 páginas'
  },
  'Atividades teóricas': {
    atividade01: 'Atividade 01 · Conceitos e métodos',
    atividade02: 'Atividade 02 · Verificação formal (sem gabarito)',
    atividade03: 'Atividade 03 · Testbenches e UVM',
    atividade04: 'Atividade 04 · Assertions',
    atividade05: 'Atividade 05 · Cobertura',
    atividade06: 'Atividade 06 · Cobertura funcional (sem gabarito)'
  }
};

// A primeira opção é a resposta correta. A ordem muda a cada tentativa.
const theoryTests = [
  {title:'Métodos de verificação', questions:[
    ['Uma porta XOR recebe 1 e 1. O simulador mostra 1 na saída. Que evidência demonstra a falha funcional?',
     ['A especificação prevê 0 para entradas iguais.', 'O teste não visitou as quatro combinações.', 'A saída mudou durante a simulação.', 'O circuito foi descrito em RTL.'],
     'Uma XOR vale 1 apenas quando as entradas diferem. Um único caso divergente já demonstra a falha.', 'atividade01',1],
    ['A síntese otimizou a lógica combinacional de um bloco. Como conferir se a saída coincide com o RTL para todas as entradas?',
     ['Verificação de equivalência combinacional', 'Cobertura de transições', 'Teste aleatório de algumas entradas', 'Verificação de regras geométricas'],
     'A equivalência compara as duas implementações para o domínio de entradas definido. A estrutura interna pode mudar.', 'na03',7],
    ['O model checker encontrou uma sequência que viola a regra de que duas concessões nunca podem estar ativas juntas. O que fazer primeiro?',
     ['Reproduzir o contraexemplo e conferir as hipóteses do ambiente.', 'Descartar o resultado até a cobertura chegar a 100%.', 'Marcar a sequência como um caso aprovado.', 'Substituir a propriedade por uma medição de atividade.'],
     'O contraexemplo mostra um caminho até a violação. Conferir as restrições ajuda a distinguir uma falha do projeto de um ambiente modelado incorretamente.', 'na03',6],
    ['Um milhão de vetores passaram na simulação de uma unidade aritmética de 64 bits. Qual conclusão é justificada?',
     ['As saídas verificadas coincidiram com as esperadas nos casos executados.', 'Toda combinação de operandos foi verificada.', 'A implementação é formalmente equivalente à especificação.', 'Toda propriedade temporal foi provada.'],
     'A simulação observa as trajetórias exercitadas. A quantidade de testes, por si só, não informa quais situações ficaram de fora.', 'na04',17],
    ['Um contador de 4 bits deve voltar a zero após 15 quando habilitado. O que representa uma propriedade verificável?',
     ['Se o valor é 15 e a contagem está habilitada, sem reset, o próximo valor é 0.', 'A contagem deve ser boa.', 'O ambiente executará 500 ciclos.', 'O módulo ocupa poucos recursos.'],
     'A propriedade relaciona uma condição observável a um resultado esperado em um instante definido.', 'na03',14],
    ['Em um testbench autocorretivo, quem determina qual deveria ser o resultado de uma operação?',
     ['Um modelo de referência baseado na especificação', 'O relógio do testbench', 'O coletor de cobertura', 'A própria saída observada, copiada como valor esperado'],
     'O modelo fornece a previsão independente usada na comparação. Copiar a saída do DUT para os dois lados esconderia divergências.', 'na04',5],
    ['Qual abordagem usa regras de inferência para demonstrar matematicamente que uma implementação satisfaz uma especificação?',
     ['Prova de teoremas', 'Simulação dirigida', 'Cobertura de linhas', 'Inspeção visual de formas de onda'],
     'Na prova de teoremas, requisitos e projeto são expressos matematicamente e a conclusão é derivada de premissas.', 'na03',8],
    ['Um chip passa nos testes de comportamento, mas duas trilhas estão mais próximas que o permitido pela fabricação. Qual análise identifica diretamente o problema?',
     ['Verificação física das regras de layout', 'Cobertura de funções', 'Comparação de resultados aritméticos', 'Geração aleatória de transações'],
     'O espaçamento é uma restrição geométrica. Vetores de entrada e saída não medem a distância física entre trilhas.', 'na01',5]
  ]},
  {title:'Testbenches e UVM',questions:[
    ['Uma falha ocorre com o vetor 0xFF seguido de 0x00. Como reproduzi-la de forma determinística?',
     ['Aplicar a sequência em um teste dirigido com o mesmo estado inicial.', 'Trocar a semente a cada execução.', 'Medir apenas a cobertura de linhas.', 'Aguardar a sequência surgir sem restrições.'],
     'O teste dirigido fixa as condições e a ordem necessárias para repetir a falha.', 'na05',8],
    ['Um gerador deve variar o endereço, mas toda leitura precisa estar alinhada a 4 bytes. Que restrição usar?',
     ['addr % 4 == 0', 'addr % 4 == 1', 'addr == 4', 'addr < 4'],
     'Os múltiplos de quatro têm resto zero. Fixar o endereço em 4 eliminaria a diversidade desejada.', 'na05',11],
    ['Uma sequência UVM gera uma transação de escrita. Qual componente converte essa transação em sinais nos pinos do DUT?',
     ['Driver', 'Monitor', 'Scoreboard', 'Coverage collector'],
     'O driver executa o protocolo na interface. A sequência descreve a operação em nível de transação.', 'atividade03',1],
    ['Qual componente deve reconstruir uma transação observando os sinais da interface, sem dirigir o barramento?',
     ['Monitor', 'Driver', 'Sequencer', 'Gerador de clock'],
     'O monitor faz a observação passiva e pode enviar os dados capturados para comparação e cobertura.', 'atividade03',1],
    ['O DUT devolve 42 e o modelo prevê 41. Onde a divergência deve ser registrada numa arquitetura UVM típica?',
     ['Scoreboard', 'Sequencer', 'Driver', 'Sequence item'],
     'O scoreboard confronta transações observadas e esperadas. O driver aplica estímulos.', 'atividade03',1],
    ['Um contador recebe sempre os mesmos vetores. O teste calcula cada valor esperado e acusa divergências automaticamente. Como classificá-lo?',
     ['Dirigido e autocorretivo', 'Aleatório apenas por ter comparação', 'Exclusivamente formal', 'Passivo, pois observa resultados'],
     'A escolha dos vetores e o modo de conferir a saída são decisões independentes. Um teste dirigido pode ser autocorretivo.', 'atividade03',2],
    ['Após várias regressões aleatórias, o caso de FIFO cheia com escrita simultânea à leitura continua ausente. Qual ação trata essa lacuna?',
     ['Ajustar os estímulos para atingir a combinação e verificar o resultado.', 'Remover o caso do plano por ser raro.', 'Desligar o monitor durante a escrita.', 'Contar várias leituras isoladas como simultâneas.'],
     'A cobertura indica o cenário ausente. É possível alcançá-lo com restrições ou teste dirigido e conferir a resposta esperada.', 'na05',5],
    ['Um teste percorre todos os 16 valores de um contador, mas exibe apenas as formas de onda. O que falta para detectar automaticamente uma contagem incorreta?',
     ['Uma comparação com o esperado ou uma assertion de comportamento', 'Um período de clock maior', 'Um arquivo de ondas mais longo', 'Uma semente aleatória diferente'],
     'Percorrer os valores demonstra atividade. Para acusar erro é preciso verificar também a ordem e as condições de cada transição.', 'na06',17]
  ]},
  {title:'Assertions e cobertura',questions:[
    ['Em req |-> ##2 ack, req é verdadeiro em C3. Em qual ciclo ack é exigido?',
     ['C5','C3','C4','C6'],
     'A implicação sobreposta começa em C3. O atraso de duas amostras leva a C5.', 'na07',10],
    ['Em req |=> ##2 ack, req é verdadeiro em C3. Quando ack deve ser verdadeiro?',
     ['C6','C3','C4','C5'],
     'O consequente começa em C4 porque a implicação é não sobreposta. Duas amostras depois chegamos a C6.', 'na07',9],
    ['Para start |-> ##[2:4] done, start vale 1 apenas em C1 e done vale 1 apenas em C5. O que acontece?',
     ['A propriedade é satisfeita no limite superior da janela.', 'Falha porque done deveria valer 1 apenas em C3.', 'Falha porque done precisa durar três ciclos.', 'A primeira amostra permitida é C6.'],
     'A janela inclui C3, C4 e C5. Uma ocorrência de done em qualquer uma dessas amostras satisfaz a obrigação.', 'atividade04',1],
    ['Qual expressão exige três amostras consecutivas de busy em nível alto?',
     ['busy[*3]', 'busy ##3 busy', '##[1:3] busy', 'busy[*1:2]'],
     'A repetição consecutiva [*3] exige busy em três amostras seguidas. Um atraso entre duas ocorrências deixa as intermediárias livres.', 'na07',14],
    ['Uma assertion imediata está dentro de um bloco procedural. Quando sua expressão é avaliada?',
     ['Quando a execução alcança a instrução', 'Somente ao fim da simulação', 'Sempre no próximo flanco positivo', 'Só quando um bin de cobertura é atingido'],
     'A assertion imediata é executada no fluxo procedural. O instante depende de quando o bloco chega à instrução.', 'na07',5],
    ['Para if (enable && rst_n), foram testados apenas (0,1) e (1,1). Qual lacuna permanece?',
     ['rst_n nunca assumiu 0, embora os dois resultados da decisão tenham ocorrido.', 'enable nunca assumiu 0.', 'A decisão nunca foi verdadeira.', 'Nenhuma combinação ficou de fora.'],
     'A expressão produziu falso e verdadeiro, mas rst_n permaneceu em 1. Cobrir os dois ramos não garante variar cada condição.', 'na08',14],
    ['Uma FSM visitou todos os quatro estados e percorreu seis das oito transições previstas. Quais são as coberturas de estados e de transições?',
     ['100% e 75%', '75% e 100%', '100% e 100%', '50% e 75%'],
     'Estados visitados e arcos percorridos são métricas distintas. Os resultados são 4/4 e 6/8.', 'na08',17],
    ['Um cross combina 3 bins de operação e 4 de tamanho. Sem exclusões e com pesos iguais, 9 combinações distintas foram atingidas. Qual é a cobertura do cross?',
     ['75%', '90%', '100%', '66,7%'],
     'Há 3 × 4 = 12 combinações possíveis. Atingir 9 delas produz 9/12 = 75%. Repetir uma combinação já coberta não cria um novo bin.', 'na08',21]
  ]}
];

function theoryExam() {
  const files = Object.entries(theoryFiles).map(([group, items]) => {
    const rows = Object.entries(items).map(([id, label]) =>
      `<a class="link" href="verificacao/${id}.pdf" target="_blank" rel="noopener">${e(label)} ↗</a>`
    ).join('');
    return `<details><summary>${group} (${Object.keys(items).length})</summary>${rows}</details>`;
  }).join('');
  const choices = theoryTests.map((test, index) =>
    `<button type="button" data-test="${index}"><strong>${test.title}</strong><span>${test.questions.length} questões · Iniciar →</span></button>`
  ).join('');
  return `<section class="panel theory-exam"><h2>Prova teórica</h2>
    <h3>Materiais em PDF</h3>${files}
    <h3>Simulados interativos</h3><div class="test-choices">${choices}</div>
    <div id="attempt" tabindex="-1"></div></section>`;
}

function bindTheoryExam() {
  const area = document.getElementById('attempt');
  const choices = document.querySelector('.test-choices');
  choices.querySelectorAll('button').forEach(button => {
    const test = theoryTests[button.dataset.test];
    button.onclick = () => start(test, test.questions);
  });

  function start(test, questions) {
    let index = 0;
    const missed = [];
    choices.hidden = true;
    function display(content) {
      area.innerHTML = content;
      area.focus({preventScroll:true});
      area.scrollIntoView({block:'nearest'});
    }
    function finish() {
      const hits = questions.length - missed.length;
      display(`<h3>${test.title}</h3><p role="status"><strong>${hits} de ${questions.length} acertos · ${Math.round(100*hits/questions.length)}%</strong></p>
        ${missed.length ? '<button id="retry">Refazer as que errei</button>' : ''}
        <button id="restart">Refazer simulado</button><button id="chooseTest">Ver simulados</button>`);
      if (missed.length) area.querySelector('#retry').onclick = () => start(test, missed);
      area.querySelector('#restart').onclick = () => start(test, test.questions);
      area.querySelector('#chooseTest').onclick = leave;
    }
    function leave() {
      area.replaceChildren();
      choices.hidden = false;
      choices.querySelector('button').focus();
    }
    function showQuestion() {
      const [prompt, answers, explanation, source, page] = questions[index];
      const order = answers.map((_, i) => i);
      for (let i = order.length-1; i > 0; i--) {
        const j = Math.floor(Math.random()*(i+1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      const options = order.map((id, i) =>
        `<label><input type="radio" name="option" required value="${id}"><span>${'ABCD'[i]}. ${e(answers[id])}</span></label>`
      ).join('');
      display(`<p class="muted">${test.title} · Questão ${index+1} de ${questions.length}</p>
        <form><fieldset><legend>${e(prompt)}</legend>${options}</fieldset>
        <div role="status"></div><button type="submit">Conferir resposta</button>
        <button type="button" id="leaveTest">Sair do simulado</button></form>`);
      area.querySelector('#leaveTest').onclick = leave;
      const form = area.querySelector('form');
      const field = form.querySelector('fieldset');
      form.onsubmit = event => {
        event.preventDefault();
        if (field.disabled) {
          index++;
          if (index === questions.length) finish();
          else showQuestion();
          return;
        }
        const correct = form.elements.option.value === '0';
        if (!correct) missed.push(questions[index]);
        field.disabled = true;
        const feedback = form.querySelector('[role=status]');
        feedback.innerHTML = `<strong>${correct ? 'Você acertou!' : 'Resposta correta: '+e(answers[0])}</strong>
          <p>${e(explanation)}</p><a href="verificacao/${source}.pdf#page=${page}" target="_blank" rel="noopener">Revisar no PDF · pág. ${page} ↗</a>`;
        form.querySelector('[type=submit]').textContent = index+1 === questions.length ? 'Ver resultado' : 'Próxima questão';
        feedback.scrollIntoView({block:'nearest'});
      };
    }
    showQuestion();
  }
}
